
import React, { memo, useMemo } from "react";
import { Box, Stack, Divider } from "@mui/material";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import { format } from "date-fns";

import DietTextComponent from "../../DietComponent/DietTextComponent";
import BillDetailsThermalBill from "./BillDetailsThermalBill"
import useThermalPrint from "../../DietPos/DischargeBillComponent/useThermalPrint";
import { useSelector } from "react-redux";


const BillDetailsPreview = ({
    bill = {},
    billItems = [],
}) => {
    const { thermalBillRef, printThermalBill } = useThermalPrint();

    const empname = useSelector(state => state.LoginUserData.empname);

    const items = useMemo(() => {

        return (billItems || []).map(item => ({
            ...item,
            quantity: Number(item?.quantity || 0),
            rate: Number(item?.rate || 0),
            gst: Number(item?.gst || 0),
            gst_amount: Number(item?.gst_amount || 0),
            discount: Number(item?.discount || 0),
            amount: Number(item?.amount || 0),
        }));

    }, [billItems]);

    const totals = useMemo(() => {

        return items?.reduce((acc, item) => {

            acc.quantity += item.quantity;
            acc.subTotal += item.quantity * item.rate;
            acc.gst += item.gst_amount;
            acc.discount += item.discount;
            acc.total += item.amount;

            return acc;

        }, {
            quantity: 0,
            subTotal: 0,
            gst: 0,
            discount: 0,
            total: 0,
        });

    }, [items]);



    const formatAmount = (amount) =>
        `₹${Number(amount || 0).toFixed(2)}`;



    const RoundTotat = (amount) =>
        `₹${Math.round(Number(amount || 0))}`;


    const paymentLabel = {
        INPATIENT_CREDIT: "INPATIENT CREDIT",
        CASH: "CASH",
        BYSTANDER_CREDIT: "BYSTANDER CREDIT",
    };

    return (

        <Box
            sx={{
                width: 300,
                mx: "auto",
                p: 2,
                my: 2,
                backgroundColor: "#fff",
                border: "1px solid",
                borderColor: "divider",
                boxShadow: 2,
                fontFamily: "'Courier New', monospace",
                color: "#000",
            }}
        >

            {/* HEADER */}

            <Stack alignItems="center" spacing={0.3}>

                <ReceiptLongIcon sx={{ fontSize: 25 }} />

                <DietTextComponent
                    value="TRAVANCORE MEDICITY"
                    size={13}
                    fontWeight={900}
                />

                <DietTextComponent
                    value="BILL RECEIPT"
                    size={10}
                    fontWeight={800}
                />

                <DietTextComponent
                    value={bill?.bill_no || "-"}
                    size={8}
                    color="text.secondary"
                />

                <DietTextComponent
                    value={
                        bill?.billing_date
                            ? format(new Date(bill.billing_date), "dd-MM-yyyy hh:mm a")
                            : "-"
                    }
                    size={8}
                    color="text.secondary"
                />

            </Stack>

            <Divider sx={{ my: 1, borderStyle: "dashed" }} />

            {/* BILL INFORMATION */}

            <Stack spacing={0.5}>

                {[
                    ["Patient ID", bill?.patient_id],
                    ["Admission", bill?.admission_id],
                    ["Bill Type", paymentLabel[bill?.bill_pay_type] || bill?.bill_pay_type],
                    ["Bed", bill?.fb_bdc_no],
                ].map(([label, value]) => (

                    <Stack
                        key={label}
                        direction="row"
                        justifyContent="space-between"
                        spacing={1}
                    >

                        <DietTextComponent
                            value={label}
                            size={8}
                            color="text.secondary"
                        />

                        <DietTextComponent
                            value={value || "-"}
                            size={8}
                            fontWeight={700}
                        />

                    </Stack>

                ))}

            </Stack>

            <Divider sx={{ my: 1, borderStyle: "dashed" }} />

            {/* ITEMS */}

            <Stack spacing={0.7}>

                <Stack
                    direction="row"
                    justifyContent="space-between"
                >
                    <DietTextComponent
                        value="ITEM"
                        size={8}
                        fontWeight={900}
                    />

                    <DietTextComponent
                        value="AMOUNT"
                        size={8}
                        fontWeight={900}
                    />
                </Stack>

                <Divider sx={{ borderStyle: "dashed" }} />

                {items.map((item, index) => (

                    <Box key={item?.billing_detail_id || index}>

                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            spacing={1}
                        >

                            <Box sx={{ minWidth: 0, flex: 1 }}>

                                <DietTextComponent
                                    value={
                                        item?.item_name ||
                                        item?.description ||
                                        "Item"
                                    }
                                    size={8}
                                    fontWeight={700}
                                />

                                <DietTextComponent
                                    value={`${item.quantity} × ${formatAmount(item.rate)} | GST ${item.gst}%`}
                                    size={7}
                                    color="text.secondary"
                                />

                            </Box>

                            <DietTextComponent
                                value={formatAmount(item.amount)}
                                size={8}
                                fontWeight={800}
                            />

                        </Stack>

                    </Box>

                ))}

            </Stack>

            <Divider sx={{ my: 1, borderStyle: "dashed" }} />

            {/* TOTALS */}

            <Stack spacing={0.5}>

                {[
                    ["Subtotal", formatAmount(totals.subTotal)],
                    ["GST", formatAmount(totals.gst)],
                ].map(([label, value]) => (

                    <Stack
                        key={label}
                        direction="row"
                        justifyContent="space-between"
                    >

                        <DietTextComponent
                            value={label}
                            size={8}
                        />

                        <DietTextComponent
                            value={value}
                            size={8}
                            fontWeight={600}
                        />

                    </Stack>

                ))}

                <Divider sx={{ my: 0.7, borderStyle: "dashed" }} />

                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                >

                    <DietTextComponent
                        value="TOTAL"
                        size={12}
                        fontWeight={900}
                    />

                    <DietTextComponent
                        value={RoundTotat(totals.total)}
                        size={15}
                        fontWeight={900}
                    />

                </Stack>


            </Stack>



            {/* FOOTER */}

            <Stack alignItems="center" spacing={0.3}>

                <DietTextComponent
                    value="Thank you"
                    size={8}
                    fontWeight={700}
                />

                <DietTextComponent
                    value="Get well soon"
                    size={8}
                    color="text.secondary"
                />

            </Stack>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    mb: 2,
                }}
            >
                <button onClick={printThermalBill}>
                    Print Bill
                </button>
            </Box>

            <div
                style={{
                    position: "absolute",
                    left: "-9999px",
                    top: 0,
                }}
            >
                <BillDetailsThermalBill
                    ref={thermalBillRef}
                    bill={bill}
                    billItems={billItems}
                    empname={empname}
                />
            </div>
        </Box>
    );
};

export default memo(BillDetailsPreview);
