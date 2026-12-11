
import React, { forwardRef, useMemo } from "react";
import { format } from "date-fns";

const BillDetailsThermalBill = forwardRef(
    (
        {
            bill = {},
            billItems = [],
            empname = "",
        },
        ref
    ) => {

        const totals = useMemo(() => {

            return (billItems || [])?.reduce(
                (acc, item) => {

                    const qty = Number(item?.quantity || 0);
                    const rate = Number(item?.rate || 0);
                    const gst = Number(item?.gst_amount || 0);
                    const discount = Number(item?.discount || 0);
                    const amount = Number(item?.amount || 0);

                    acc.quantity += qty;
                    acc.subTotal += qty * rate;
                    acc.discount += discount;
                    acc.gst += gst;
                    acc.netAmount += amount;

                    return acc;

                },
                {
                    quantity: 0,
                    subTotal: 0,
                    discount: 0,
                    gst: 0,
                    netAmount: 0,
                }
            );

        }, [billItems]);

        const paymentLabel = {
            INPATIENT_CREDIT: "INPATIENT CREDIT",
            CASH: "CASH",
            BYSTANDER_CREDIT: "BYSTANDER CREDIT",
        };

        const billDate = bill?.billing_date
            ? new Date(bill.billing_date)
            : new Date();

        const formatAmount = (amount) =>
            Math.round(Number(amount || 0)).toString()



        const RoundTotat = (amount) =>
            `₹${Math.round(Number(amount || 0))}`;


        return (

            <div
                ref={ref}
                style={{
                    width: "260px",
                    fontFamily: "monospace",
                    fontSize: "12px",
                    padding: "6px",
                    fontWeight: "bold",
                    color: "#000",
                }}
            >

                {/* HEADER */}

                <div style={{ textAlign: "center" }}>

                    <div style={{ fontSize: 15 }}>
                        <b>TRAVANCORE MEDICITY</b>
                    </div>

                    Billing Receipt
                    <br />
                    Kollam

                </div>

                <hr />

                {/* BILL DETAILS */}

                <div>
                    Bill No : {bill?.bill_no || "-"}
                </div>

                <div>
                    Patient ID : {bill?.patient_id || "-"}
                </div>

                <div>
                    Date : {format(billDate, "dd/MM/yyyy hh:mm a")}
                </div>

                <div>
                    Payment : {paymentLabel[bill?.bill_pay_type] || bill?.bill_pay_type || "-"}
                </div>

                <div>
                    Bed : {bill?.fb_bdc_no || "-"}
                </div>

                <hr />

                {/* TABLE HEADER */}

                <div style={{ display: "flex", fontWeight: "bold" }}>

                    <span style={{ width: "46%" }}>
                        Item
                    </span>

                    <span style={{ width: "20%", textAlign: "right" }}>
                        Qty
                    </span>

                    <span style={{ width: "34%", textAlign: "right" }}>
                        Amt
                    </span>

                </div>

                <hr />

                {/* ITEMS */}

                {billItems.map((item, index) => {

                    const qty = Number(item?.quantity || 0);
                    const rate = Number(item?.rate || 0);

                    const itemName =
                        item?.item_name ||
                        item?.description ||
                        "Item";

                    return (

                        <div
                            key={item?.billing_detail_id || index}
                            style={{ marginBottom: 5 }}
                        >

                            <div style={{ display: "flex" }}>

                                <span
                                    style={{
                                        width: "46%",
                                        wordBreak: "break-word",
                                    }}
                                >
                                    {itemName}
                                </span>

                                <span
                                    style={{
                                        width: "20%",
                                        textAlign: "right",
                                    }}
                                >
                                    {qty}
                                </span>

                                <span
                                    style={{
                                        width: "34%",
                                        textAlign: "right",
                                    }}
                                >
                                    {formatAmount(item?.amount)}
                                </span>

                            </div>

                            <div
                                style={{
                                    fontSize: "10px",
                                    fontWeight: "normal",
                                }}
                            >
                                @ ₹{formatAmount(rate)} | GST {Number(item?.gst || 0)}%
                            </div>

                        </div>

                    );

                })}

                <hr />

                {/* TOTALS */}

                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>Sub Total</span>
                    <span>{formatAmount(totals.subTotal)}</span>
                </div>


                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>GST</span>
                    <span>{formatAmount(totals.gst)}</span>
                </div>

                <hr />

                {/* GRAND TOTAL */}

                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontWeight: "bold",
                        fontSize: "14px",
                    }}
                >

                    <span>Grand Total</span>

                    <span>
                        ₹ {RoundTotat(totals.netAmount)}
                    </span>

                </div>

                <hr />

                {/* FOOTER */}

                <div>
                    Printed By : {empname || "-"}
                </div>

                <div>
                    Printed On : {format(new Date(), "dd/MM/yyyy hh:mm a")}
                </div>

                <hr />

                <div style={{ textAlign: "center" }}>
                    Thank You
                    <br />
                    Diet & Nutrition Department
                </div>

            </div>

        );
    }
);

export default BillDetailsThermalBill;
