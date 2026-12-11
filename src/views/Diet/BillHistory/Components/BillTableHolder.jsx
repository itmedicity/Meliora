
import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Box } from "@mui/joy";

import DietTextComponent from "../../DietComponent/DietTextComponent";
import DietButton from "../../DietComponent/DietButton";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";

import BillHistoryTable from "./BillHistoryTable";

const BillTableHolder = ({
    bills = [],
    loading = false,
    pagination = {},
    getBillHistory,
    setOpenModal,
    setDeliveryPatient
}) => {

    const [selectedBill, setSelectedBill] = useState(null);

    const handleViewBill = (bill) => {
        setSelectedBill(bill);
        setDeliveryPatient?.(bill);
        setOpenModal?.("bill-details");
    };

    return (
        <Box sx={{ mt: 1 }}>

            {bills.length === 0 && !loading ? (
                <Box
                    sx={{
                        p: 1.5,
                        borderRadius: 2,
                        bgcolor: "#fff3f3",
                        border: "1px dashed #ffb3b3",
                        fontSize: 13
                    }}
                >
                    No bill records found.
                </Box>
            ) : (
                <>
                    {/* HOLDER HEADER */}
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            mb: 1
                        }}
                    >
                        <DietTextComponent
                            size={15}
                            value={`Bills (${pagination?.total ?? bills.length})`}
                            color="#5a2d82"
                        />

                        <DietButton
                            name="View Bill"
                            width={120}
                            icon={ReceiptLongIcon}
                            disabled={!selectedBill}
                            onClick={() => handleViewBill(selectedBill)}
                        />
                    </Box>

                    {/* TABLE */}
                    <AnimatePresence>
                        <BillHistoryTable
                            data={bills}
                            loading={loading}
                            pagination={pagination}
                            getBillHistory={getBillHistory}
                            onViewBill={handleViewBill}
                            selectedBill={selectedBill}
                        />
                    </AnimatePresence>
                </>
            )}
        </Box>
    );
};

export default BillTableHolder;
