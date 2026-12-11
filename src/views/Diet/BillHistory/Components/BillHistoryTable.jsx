
import React from "react";
import { Virtuoso } from "react-virtuoso";
import {
    Box,
    Paper,
    Chip,
    Tooltip,
    IconButton
} from "@mui/material";
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
// import VisibilityIcon from "@mui/icons-material/Visibility";

import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";

import DietTextComponent from "../../DietComponent/DietTextComponent";

const PURPLE = "#7c51a1";

const Cell = ({ width, children, justifyContent = "flex-start" }) => (
    <Box
        sx={{
            width,
            minWidth: width,
            maxWidth: width,
            display: "flex",
            alignItems: "center",
            justifyContent,
            boxSizing: "border-box",
            overflow: "hidden"
        }}
    >
        {children}
    </Box>
);

const formatAmount = (amount) => {
    return `₹ ${Number(amount || 0).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })}`;
};

const formatDate = (date) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
};

const formatLabel = (value) => {
    if (!value) return "-";

    return String(value)
        .toLowerCase()
        .replace(/_/g, " ")
        .replace(/\b\w/g, char => char.toUpperCase());
};

const getStatusConfig = (status) => {
    const configs = {
        PAID: {
            color: "#15803d",
            background: "rgba(22, 163, 74, 0.10)",
            border: "rgba(22, 163, 74, 0.25)"
        },
        OPEN: {
            color: "#b45309",
            background: "rgba(245, 158, 11, 0.10)",
            border: "rgba(245, 158, 11, 0.25)"
        },
        PARTIAL: {
            color: "#2563eb",
            background: "rgba(37, 99, 235, 0.10)",
            border: "rgba(37, 99, 235, 0.25)"
        },
        CANCELLED: {
            color: "#dc2626",
            background: "rgba(220, 38, 38, 0.10)",
            border: "rgba(220, 38, 38, 0.25)"
        }
    };

    return configs[status] || {
        color: "#555",
        background: "#f3f4f6",
        border: "#ddd"
    };
};

const BillHistoryTable = ({
    data = [],
    loading = false,
    pagination = {},
    getBillHistory,
    onViewBill
}) => {

    const columns = [
        ["Sl.No", 55],
        ["Bill No", 190],
        ["Patient ID", 125],
        ["Admission ID", 125],
        ["Bill Date", 105],
        ["Bill Type", 130],
        ["Total Amount", 160],
        ["Paid Amount", 160],
        ["Balance", 120],
        ["Status", 105],
        ["Payment Type", 145],
        ["Location", 100],
        ["Settled", 85],
        ["Action", 105]
    ];

    const page = pagination?.page || 1;
    const totalPages = pagination?.totalPages || 0;

    const handlePageChange = (nextPage) => {
        if (
            nextPage < 1 ||
            nextPage > totalPages ||
            nextPage === page ||
            loading
        ) {
            return;
        }

        getBillHistory?.(nextPage);
    };

    return (
        <Paper
            sx={{
                width: "100%",
                overflow: "hidden",
                mt: 1,
                borderRadius: 1.5
            }}
        >
            {/* TABLE HEADER */}
            <Box
                display="flex"
                sx={{
                    bgcolor: PURPLE,
                    py: 0.8,
                    px: 1,
                    borderBottom: "1px solid lightgrey",
                    position: "sticky",
                    top: 0,
                    zIndex: 2
                }}
            >
                {columns.map(([label, width]) => (
                    <Cell key={label} width={width}>
                        <DietTextComponent
                            value={label}
                            weight={600}
                            color="white"
                            size={15}
                        />
                    </Cell>
                ))}
            </Box>

            {/* TABLE BODY */}
            <Virtuoso
                style={{ height: "58vh" }}
                data={data}
                computeItemKey={(index, row) => row?.billing_id || index}
                itemContent={(index, row) => {

                    const statusConfig = getStatusConfig(
                        row?.billing_status
                    );

                    const isSettled = row?.is_settled === "Y";

                    return (
                        <Box
                            display="flex"
                            sx={{
                                borderBottom: "1px solid #eee",
                                alignItems: "center",
                                px: 1,
                                py: 0.85,
                                backgroundColor:
                                    index % 2 === 0 ? "#fff" : "#fafafa",
                                "&:hover": {
                                    backgroundColor: "#f6f0fa"
                                }
                            }}
                        >
                            <Cell width={55}>
                                <DietTextComponent
                                    value={(page - 1) * (pagination?.limit || 20) + index + 1}
                                    size={11}
                                />
                            </Cell>

                            <Cell width={190}>
                                <Tooltip title={row?.bill_no || ""}>
                                    <Box>
                                        <DietTextComponent
                                            value={row?.bill_no || "-"}
                                            size={14}
                                            weight={600}
                                            color={PURPLE}
                                        />
                                    </Box>
                                </Tooltip>
                            </Cell>

                            <Cell width={125}>
                                <DietTextComponent
                                    value={row?.patient_id || "-"}
                                    size={14}
                                />
                            </Cell>

                            <Cell width={125}>
                                <DietTextComponent
                                    value={row?.admission_id || "-"}
                                    size={14}
                                />
                            </Cell>

                            <Cell width={105}>
                                <DietTextComponent
                                    value={formatDate(row?.billing_date)}
                                    size={14}
                                />
                            </Cell>

                            <Cell width={130}>
                                <DietTextComponent
                                    value={formatLabel(row?.bill_type)}
                                    size={14}
                                />
                            </Cell>

                            <Cell width={160}>
                                <DietTextComponent
                                    value={formatAmount(row?.total_amount)}
                                    size={14}
                                    weight={600}
                                />
                            </Cell>

                            <Cell width={160}>
                                <DietTextComponent
                                    value={formatAmount(row?.paid_amount)}
                                    size={14}
                                    color="#15803d"
                                />
                            </Cell>

                            <Cell width={120}>
                                <DietTextComponent
                                    value={formatAmount(row?.balance_amount)}
                                    size={14}
                                    color={
                                        Number(row?.balance_amount) > 0
                                            ? "#dc2626"
                                            : "#15803d"
                                    }
                                    weight={600}
                                />
                            </Cell>

                            <Cell width={105}>
                                <Chip
                                    label={formatLabel(row?.billing_status)}
                                    size="small"
                                    sx={{
                                        height: 23,
                                        borderRadius: "6px",
                                        fontSize: 13,
                                        fontWeight: 700,
                                        color: statusConfig.color,
                                        backgroundColor: statusConfig.background,
                                        border: `1px solid ${statusConfig.border}`,
                                        "& .MuiChip-label": {
                                            px: 1
                                        }
                                    }}
                                />
                            </Cell>

                            <Cell width={145}>
                                <DietTextComponent
                                    value={formatLabel(row?.bill_pay_type)}
                                    size={14}
                                />
                            </Cell>

                            <Cell width={100}>
                                <DietTextComponent
                                    value={formatLabel(row?.bill_generated_location)}
                                    size={14}
                                />
                            </Cell>

                            <Cell width={85}>
                                <Chip
                                    label={isSettled ? "Yes" : "No"}
                                    size="small"
                                    sx={{
                                        height: 22,
                                        minWidth: 48,
                                        fontSize: 13,
                                        fontWeight: 700,
                                        color: isSettled ? "#15803d" : "#b45309",
                                        backgroundColor: isSettled
                                            ? "rgba(22,163,74,0.10)"
                                            : "rgba(245,158,11,0.10)"
                                    }}
                                />
                            </Cell>

                            <Cell width={105}>
                                <Tooltip title="View Bill Details">
                                    <IconButton
                                        size="small"
                                        onClick={() => onViewBill?.(row)}
                                        sx={{
                                            color: PURPLE,
                                            "&:hover": {
                                                backgroundColor: "rgba(124,81,161,0.10)"
                                            }
                                        }}
                                    >
                                        <ReceiptLongIcon fontSize="small" />
                                    </IconButton>
                                </Tooltip>
                            </Cell>
                        </Box>
                    );
                }}
            />

            {/* PAGINATION FOOTER */}
            <Box
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                sx={{
                    px: 1.5,
                    py: 1,
                    borderTop: "1px solid #eee",
                    backgroundColor: "#fafafa"
                }}
            >
                <DietTextComponent
                    value={`Total Bills: ${pagination?.total || 0}`}
                    size={11}
                    weight={600}
                    color="#555"
                />

                <Box display="flex" alignItems="center" gap={1}>
                    <DietTextComponent
                        value={`Page ${page} of ${totalPages || 1}`}
                        size={11}
                        color="#555"
                    />

                    <Tooltip title="Previous Page">
                        <span>
                            <IconButton
                                size="small"
                                disabled={
                                    !pagination?.hasPreviousPage || loading
                                }
                                onClick={() => handlePageChange(page - 1)}
                            >
                                <KeyboardArrowLeftIcon fontSize="small" />
                            </IconButton>
                        </span>
                    </Tooltip>

                    <Tooltip title="Next Page">
                        <span>
                            <IconButton
                                size="small"
                                disabled={
                                    !pagination?.hasNextPage || loading
                                }
                                onClick={() => handlePageChange(page + 1)}
                            >
                                <KeyboardArrowRightIcon fontSize="small" />
                            </IconButton>
                        </span>
                    </Tooltip>
                </Box>
            </Box>
        </Paper>
    );
};

export default BillHistoryTable;
