use aiken/collection/list
use cardano/address.{Address, Script}
use cardano/assets.{lovelace_of}
use cardano/transaction.{Output, OutputReference, Transaction, placeholder}
use helpers.{mock_output_reference}

// Tip jar: anyone can put ADA in, and the owner takes it out.
// (Quick version for the demo.)

pub type TipDatum {
  owner: ByteArray,
  note: ByteArray,
}

pub type TipAction {
  Withdraw
  Topup
}

validator tipjar {
  spend(
    datum: Option<TipDatum>,
    action: TipAction,
    _own_ref: OutputReference,
    tx: Transaction,
  ) {
    when action is {
      // TODO: check the signer is the owner
      Withdraw -> True
      Topup -> {
        expect Some(d) = datum
        let to_jar = list.filter(
          tx.outputs,
          fn(o) {
            when o.address.payment_credential is {
              Script(_) -> True
              _ -> False
            }
          },
        )
        let total = list.foldl(
          to_jar,
          0,
          fn(o, acc) { acc + lovelace_of(o.value) },
        )
        total > 0 && d.owner != ""
      }
    }
  }

  else(_) {
    fail
  }
}

test topup_needs_some_ada() fail {
  tipjar.spend(
    Some(TipDatum { owner: #"aa", note: "hi" }),
    Topup,
    mock_output_reference(0),
    placeholder,
  )
}

test withdraw_works() {
  let addr: Address = address.from_script(#"00")
  let _ = Output {
    address: addr,
    value: assets.zero,
    datum: transaction.NoDatum,
    reference_script: None,
  }
  tipjar.spend(None, Withdraw, mock_output_reference(0), placeholder)
}
