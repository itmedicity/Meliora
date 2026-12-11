
import React, { memo, useMemo, useState } from "react";
import {
    Drawer,
    Box,
    Stack,
    Divider,
    IconButton,
    Chip,
    CircularProgress,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import ReceiptIcon from '@mui/icons-material/Receipt';
import DietTextComponent from "../../DietComponent/DietTextComponent";
import { useGetBillingDetails } from "../../CommonData/UseQuery";
import BillDetailsPreview from './BillDetailsPreview'
import DietButton from "../../DietComponent/DietButton";

const BillDetailsDrawer = ({
    open,
    onClose,
    bill = {},
    width = 480,
}) => {

    /* =========================================================
       BILL DETAILS
    ========================================================= */

    const {
        billing_id,
    } = bill ?? {};


    const [openbillpreview, setOpenBillPreview] = useState(false)

    /* =========================================================
       BILLING DETAILS API
    ========================================================= */

    const {
        data: BillingDetailsResponse,
        isLoading: isBillingLoading,
        isError: isBillingError,
    } = useGetBillingDetails(billing_id);


    /* =========================================================
       BILL ITEMS
    ========================================================= */

    const BillItems = useMemo(() => {

        if (Array.isArray(BillingDetailsResponse)) {
            return BillingDetailsResponse;
        }

        if (Array.isArray(BillingDetailsResponse?.data)) {
            return BillingDetailsResponse.data;
        }

        if (Array.isArray(BillingDetailsResponse?.data?.data)) {
            return BillingDetailsResponse.data.data;
        }

        return [];

    }, [
        BillingDetailsResponse
    ]);


    /* =========================================================
       FORMAT BILL ITEMS
    ========================================================= */

    const FinalFilteredData = useMemo(() => {

        return (BillItems || []).map(item => ({

            ...item,

            billing_detail_id:
                item?.billing_detail_id,

            item_id:
                item?.item_id,

            item_name:
                item?.item_name || item?.description || "-",

            quantity:
                Number(item?.quantity || 0),

            rate:
                Number(item?.rate || 0),

            gst:
                Number(item?.gst || 0),

            gst_amount:
                Number(item?.gst_amount || 0),

            discount:
                Number(item?.discount || 0),

            amount:
                Number(item?.amount || 0),

            delivery_status:
                item?.item_delivery_status || "PENDING",

            delivery_id:
                item?.delivery_id || null,

            delivered_qty:
                Number(item?.delivered_qty || 0),

            delivery_remarks:
                item?.delivery_remarks || null,

        }));

    }, [
        BillItems
    ]);


    /* =========================================================
       BILL TOTALS
    ========================================================= */

    const BillSummary = useMemo(() => {

        return (FinalFilteredData || []).reduce(
            (acc, item) => {

                acc.totalQuantity += item.quantity;
                acc.subTotal += item.rate * item.quantity;
                acc.totalGST += item.gst_amount;
                acc.totalDiscount += item.discount;
                acc.totalAmount += item.amount;

                return acc;

            },
            {
                totalQuantity: 0,
                subTotal: 0,
                totalGST: 0,
                totalDiscount: 0,
                totalAmount: 0,
            }
        );

    }, [
        FinalFilteredData
    ]);


    /* =========================================================
       FORMAT
    ========================================================= */

    const formatAmount = (amount) =>
        `₹${Number(amount || 0).toFixed(2)}`;



    const RoundTotat = (amount) =>
        `₹${Math.round(Number(amount || 0))}`;


    const status = bill?.billing_status || "OPEN";

    const statusColors = {
        PAID: "success",
        OPEN: "warning",
        PARTIAL: "info",
        CANCELLED: "error",
    };


    /* =========================================================
       RENDER
    ========================================================= */

    return (

        <Drawer
            anchor="right"
            open={open}
            onClose={onClose}
            PaperProps={{
                sx: {
                    width: {
                        xs: "100%",
                        sm: width,
                    },
                    backgroundColor: "#f7f8fa",
                },
            }}
        >

            <Box
                sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                }}
            >

                {/* =====================================================
                    HEADER
                ===================================================== */}

                <Box
                    sx={{
                        backgroundColor: "background.paper",
                        px: 2,
                        py: 1.5,
                    }}
                >

                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >

                        <Stack direction="row" spacing={1} alignItems="center">

                            <Box
                                sx={{
                                    width: 38,
                                    height: 38,
                                    borderRadius: 2,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    backgroundColor: "primary.50",
                                    color: "primary.main",
                                }}
                            >
                                <ReceiptLongIcon sx={{ fontSize: 21 }} />
                            </Box>

                            <Box>

                                <DietTextComponent
                                    value="BILL DETAILS"
                                    size={14}
                                    fontWeight={800}
                                />

                                <DietTextComponent
                                    value={bill?.bill_no || "Bill Information"}
                                    size={10}
                                    color="text.secondary"
                                />

                            </Box>

                        </Stack>

                        <Stack direction="row" spacing={1} alignItems="center">

                            <Chip
                                size="small"
                                label={status}
                                color={statusColors[status] || "default"}
                                sx={{
                                    height: 23,
                                    fontSize: 9,
                                    fontWeight: 800,
                                }}
                            />

                            <IconButton size="small" onClick={onClose}>
                                <CloseIcon fontSize="small" />
                            </IconButton>

                        </Stack>

                    </Stack>

                </Box>


                {/* =====================================================
                    BILL INFORMATION
                ===================================================== */}

                <Box
                    sx={{
                        backgroundColor: "background.paper",
                        px: 2,
                        pb: 1.5,
                    }}
                >

                    <Divider sx={{ mb: 1.5 }} />

                    <Stack
                        direction="row"
                        spacing={2}
                        justifyContent="space-between"
                    >

                        <Stack direction="row" spacing={0.7} alignItems="center">

                            <PersonOutlineIcon
                                sx={{ fontSize: 17, color: "text.secondary" }}
                            />

                            <Box>
                                <DietTextComponent
                                    value="PATIENT ID"
                                    size={8}
                                    color="text.secondary"
                                />

                                <DietTextComponent
                                    value={bill?.patient_id || "-"}
                                    size={10}
                                    fontWeight={700}
                                />
                            </Box>

                        </Stack>


                        <Stack direction="row" spacing={0.7} alignItems="center">

                            <LocalHospitalOutlinedIcon
                                sx={{ fontSize: 17, color: "text.secondary" }}
                            />

                            <Box>
                                <DietTextComponent
                                    value="ADMISSION"
                                    size={8}
                                    color="text.secondary"
                                />

                                <DietTextComponent
                                    value={bill?.admission_id || "-"}
                                    size={10}
                                    fontWeight={700}
                                />
                            </Box>

                        </Stack>


                        <Stack direction="row" spacing={0.7} alignItems="center">

                            <CalendarTodayOutlinedIcon
                                sx={{ fontSize: 15, color: "text.secondary" }}
                            />

                            <Box>
                                <DietTextComponent
                                    value="BILL DATE"
                                    size={8}
                                    color="text.secondary"
                                />

                                <DietTextComponent
                                    value={bill?.billing_date || "-"}
                                    size={10}
                                    fontWeight={700}
                                />
                            </Box>

                        </Stack>

                    </Stack>

                    <Divider sx={{ mt: 1.5 }} />

                    <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                        sx={{ mt: 1 }}
                    >

                        <PaymentsOutlinedIcon
                            sx={{ fontSize: 16, color: "text.secondary" }}
                        />

                        <DietTextComponent
                            value={`PAYMENT TYPE: ${bill?.bill_pay_type || "-"}`}
                            size={9}
                            fontWeight={700}
                        />

                    </Stack>

                </Box>


                {/* =====================================================
                    BILL ITEMS AND TOTALS
                ===================================================== */}

                <Box
                    sx={{
                        flex: 1,
                        overflowY: "auto",
                        p: 1.5,
                    }}
                >

                    {/* BILL ITEMS TABLE */}

                    <Box
                        sx={{
                            backgroundColor: "background.paper",
                            border: "1px solid",
                            borderColor: "divider",
                            borderRadius: 2,
                            overflow: "hidden",
                        }}
                    >

                        {/* TABLE TITLE */}

                        <Box sx={{ px: 1.5, py: 1 }}>

                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                            >

                                <DietTextComponent
                                    value="BILL ITEMS"
                                    size={11}
                                    fontWeight={800}
                                />

                                <DietTextComponent
                                    value={`${FinalFilteredData.length} ITEMS`}
                                    size={9}
                                    color="text.secondary"
                                    fontWeight={700}
                                />

                            </Stack>

                        </Box>

                        <Divider />


                        {/* TABLE HEADER */}

                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "minmax(0, 1fr) 35px 55px 40px 65px",
                                gap: 0.5,
                                px: 1.5,
                                py: 1,
                                backgroundColor: "grey.50",
                                alignItems: "center",
                            }}
                        >

                            {["ITEM", "QTY", "RATE", "GST", "AMOUNT"].map(label => (

                                <DietTextComponent
                                    key={label}
                                    value={label}
                                    size={8}
                                    fontWeight={800}
                                    color="text.secondary"
                                />

                            ))}

                        </Box>

                        <Divider />


                        {/* TABLE BODY */}

                        {isBillingLoading ? (

                            <Box
                                sx={{
                                    py: 4,
                                    display: "flex",
                                    justifyContent: "center",
                                }}
                            >
                                <CircularProgress size={22} />
                            </Box>

                        ) : isBillingError ? (

                            <Box sx={{ p: 2 }}>

                                <DietTextComponent
                                    value="Unable to load bill items"
                                    size={10}
                                    color="error"
                                />

                            </Box>

                        ) : FinalFilteredData.length === 0 ? (

                            <Box sx={{ p: 2 }}>

                                <DietTextComponent
                                    value="No bill items found"
                                    size={10}
                                    color="text.secondary"
                                />

                            </Box>

                        ) : (

                            FinalFilteredData.map((item, index) => (

                                <React.Fragment key={item.billing_detail_id}>

                                    <Box
                                        sx={{
                                            display: "grid",
                                            gridTemplateColumns: "minmax(0, 1fr) 35px 55px 40px 65px",
                                            gap: 0.5,
                                            px: 1.5,
                                            py: 1.3,
                                            alignItems: "center",
                                        }}
                                    >

                                        <DietTextComponent
                                            value={item.item_name}
                                            size={9}
                                            fontWeight={600}
                                        />

                                        <DietTextComponent
                                            value={item.quantity}
                                            size={9}
                                        />

                                        <DietTextComponent
                                            value={formatAmount(item.rate)}
                                            size={9}
                                        />

                                        <DietTextComponent
                                            value={`${item.gst}%`}
                                            size={9}
                                        />

                                        <DietTextComponent
                                            value={formatAmount(item.amount)}
                                            size={9}
                                            fontWeight={700}
                                        />

                                    </Box>

                                    {index !== FinalFilteredData.length - 1 && (
                                        <Divider
                                            sx={{
                                                borderStyle: "dashed",
                                            }}
                                        />
                                    )}

                                </React.Fragment>

                            ))

                        )}


                        {/* TABLE FOOTER */}

                        {!isBillingLoading && !isBillingError && FinalFilteredData.length > 0 && (

                            <>
                                <Divider />

                                <Box sx={{ px: 1.5, py: 1 }}>

                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                    >

                                        <DietTextComponent
                                            value="Total Quantity"
                                            size={9}
                                            color="text.secondary"
                                        />

                                        <DietTextComponent
                                            value={BillSummary.totalQuantity}
                                            size={10}
                                            fontWeight={800}
                                        />

                                    </Stack>

                                </Box>
                            </>

                        )}

                    </Box>


                    {/* =====================================================
                        BILL TOTALS
                    ===================================================== */}

                    <Box
                        sx={{
                            mt: 1.5,
                            backgroundColor: "background.paper",
                            border: "1px solid",
                            borderColor: "divider",
                            borderRadius: 2,
                            p: 1.5,
                        }}
                    >

                        {[
                            ["Sub Total", formatAmount(BillSummary.subTotal)],
                            ["GST Amount", formatAmount(BillSummary.totalGST)],
                            ["Discount", formatAmount(BillSummary.totalDiscount)],
                        ].map(([label, amount]) => (

                            <Stack
                                key={label}
                                direction="row"
                                justifyContent="space-between"
                                sx={{ mb: 1 }}
                            >

                                <DietTextComponent
                                    value={label}
                                    size={9}
                                    color="text.secondary"
                                />

                                <DietTextComponent
                                    value={amount}
                                    size={10}
                                    fontWeight={600}
                                />

                            </Stack>

                        ))}


                        <Divider sx={{ my: 1 }} />


                        {/* TOTAL */}

                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                        >

                            <DietTextComponent
                                value="TOTAL AMOUNT"
                                size={11}
                                fontWeight={800}
                            />

                            <DietTextComponent
                                value={RoundTotat(BillSummary.totalAmount)}
                                size={13}
                                fontWeight={800}
                            />

                        </Stack>


                        <Divider sx={{ my: 1 }} />


                        {/* PAYMENT DETAILS */}

                        {[
                            ["Bill Total", bill?.total_amount],
                            ["Paid Amount", bill?.paid_amount],
                            ["Balance Amount", bill?.balance_amount],
                        ].map(([label, amount]) => (

                            <Stack
                                key={label}
                                direction="row"
                                justifyContent="space-between"
                                sx={{ mb: 1 }}
                            >

                                <DietTextComponent
                                    value={label}
                                    size={9}
                                    color="text.secondary"
                                />

                                <DietTextComponent
                                    value={amount != null ? formatAmount(amount) : "-"}
                                    size={10}
                                    fontWeight={700}
                                />

                            </Stack>

                        ))}

                    </Box>

                </Box>


                {
                    openbillpreview &&
                    <BillDetailsPreview
                        bill={bill}
                        billItems={FinalFilteredData}
                    />
                }
                {/* =====================================================
                    FOOTER
                ===================================================== */}

                <Box
                    sx={{
                        backgroundColor: "background.paper",
                        borderTop: "1px solid",
                        borderColor: "divider",
                        px: 2,
                        py: 1.5,
                    }}
                >

                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >

                        <DietTextComponent
                            value="BILL INFORMATION"
                            size={9}
                            color="text.secondary"
                        />

                        <DietButton
                            name="Preview"
                            onClick={() => setOpenBillPreview(prev => !prev)}
                            icon={ReceiptIcon}
                        />


                    </Stack>

                </Box>
            </Box>
        </Drawer>
    );
};

export default memo(BillDetailsDrawer);
