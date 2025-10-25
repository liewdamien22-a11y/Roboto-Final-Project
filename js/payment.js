$(document).ready(function() {
    // retrieve value from sessionStorage
    var paymentAmt = sessionStorage.getItem("totalCost");

    // set value in html element
    $("#amt-value").html(paymentAmt);

    paypal.Buttons(
        {
            createOrder: function(data, actions) {
                return actions.order.create({
                    purchase_units: [{
                        amount: {
                        value: paymentAmt,
                        }
                    }]
                });
            },
            onApprove: function(data, actions) {
                // This function captures the funds from the transaction.
                return actions.order.capture().then(function(details) {
                    // This function shows a transaction success message to your buyer.
                    alert('Transaction completed by ' 
                        + details.payer.name.given_name);
                    window.location.replace("index.html");
                });
            }
        }
    ).render('#paypal-btn');
});



