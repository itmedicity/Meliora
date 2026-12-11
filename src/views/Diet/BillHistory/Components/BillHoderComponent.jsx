
import React, { memo, useState } from "react";
import { Box } from "@mui/joy";


import BillHistoryTable from "./BillHistoryTable";
import BillDetailsDrawer from "./BillDetailsDrawer";

// const DRAWER_WIDTH = 280;

const BillHoderComponent = ({
    bills = [],
    loading = false,
    pagination = {},
    getBillHistory,


}) => {


    const [selectedBill, setSelectedBill] = useState(null);
    const [openBillDrawer, setOpenBillDrawer] = useState(false);

    const handleViewBill = (bill) => {
        setSelectedBill(bill);
        setOpenBillDrawer(true);
    };

    return (
        <Box
            sx={{
                width: "100%",
                minHeight: "65vh",
                maxHeight: "75vh",
                mt: 1,
                bgcolor: "#f6f6f6d9",
                position: "relative",
                overflow: "hidden",
                borderRadius: "md"
            }}
        >

            <Box

                sx={{
                    height: "100%",
                    px: 2,
                    // pl: open ? `${DRAWER_WIDTH + 20}px` : "26px",
                    transition: "padding-left 0.3s ease",
                    overflowY: "auto",
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                    "&::-webkit-scrollbar": {
                        display: "none"
                    }
                }}
            >

                {/* BILL TABLE */}
                <BillHistoryTable
                    data={bills}
                    loading={loading}
                    pagination={pagination}
                    getBillHistory={getBillHistory}
                    onViewBill={handleViewBill}
                />
            </Box>


            <BillDetailsDrawer
                open={openBillDrawer}
                onClose={() => setOpenBillDrawer(false)}
                bill={selectedBill}
            />
            {/* LEFT INTERNAL DRAWER */}
            {/* <BillHistoryDrawer
                open={open}
                onClose={() => setOpen(false)}
                width={DRAWER_WIDTH}
            /> */}
        </Box>
    );
};

export default memo(BillHoderComponent);
