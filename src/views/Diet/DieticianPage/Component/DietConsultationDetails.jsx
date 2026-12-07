import React, { memo } from "react";
import { Box, Typography, Chip, Divider } from "@mui/joy";

import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";
import BedOutlinedIcon from "@mui/icons-material/BedOutlined";
import LocalFireDepartmentOutlinedIcon from "@mui/icons-material/LocalFireDepartmentOutlined";
import FitnessCenterOutlinedIcon from "@mui/icons-material/FitnessCenterOutlined";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import RestaurantMenuOutlinedIcon from "@mui/icons-material/RestaurantMenuOutlined";
import AssignmentIndOutlinedIcon from "@mui/icons-material/AssignmentIndOutlined";
import MeetingRoomOutlinedIcon from "@mui/icons-material/MeetingRoomOutlined";


const PRIMARY = "#9d25b8";

const DetailItem = ({ icon: Icon, label, value }) => (
    <Box
        sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            minWidth: 0,
            py: 0.65,
        }}
    >
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: PRIMARY,
                width: 24,
                minWidth: 24,
            }}
        >
            <Icon sx={{ fontSize: 17 }} />
        </Box>

        <Box
            sx={{
                display: "flex",
                alignItems: "baseline",
                gap: 0.7,
                minWidth: 0,
                flex: 1,
                flexWrap: "wrap",
            }}
        >
            <Typography
                level="body-xs"
                sx={{
                    color: "text.tertiary",
                    fontWeight: 600,
                }}
            >
                {label}:
            </Typography>

            <Typography
                level="body-sm"
                sx={{
                    color: "text.primary",
                    fontWeight: 700,
                    overflowWrap: "anywhere",
                }}
            >
                {value || "-"}
            </Typography>
        </Box>
    </Box>
);

const Section = ({ title, children }) => (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
        <Typography
            sx={{
                fontSize: 12,
                fontWeight: 800,
                color: "text.primary",
                mb: 0.3,
            }}
        >
            {title}
        </Typography>

        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: {
                    xs: "minmax(0, 1fr)",
                    sm: "repeat(2, minmax(0, 1fr))",
                },
                columnGap: 2,
            }}
        >
            {children}
        </Box>
    </Box>
);

const DietConsultationDetails = ({ consultation = {} }) => {

    const status =
        consultation?.assignment_status || consultation?.diet_status;

    const getStatusColor = (value) => {
        switch (value) {
            case "APPROVED":
            case "COMPLETED":
            case "ACTIVE":
                return "success";
            case "IN_PROGRESS":
                return "primary";
            case "ASSIGNED":
            case "PENDING":
                return "warning";
            case "REASSIGNED":
                return "neutral";
            case "STOPPED":
            case "CANCELLED":
                return "danger";
            default:
                return "neutral";
        }
    };

    const formatDate = (value) => {
        if (!value) return "-";

        const date = new Date(value.replace(" ", "T"));

        if (Number.isNaN(date.getTime())) return value;

        return date.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };


    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1,
                width: "100%",
                minWidth: 0,
            }} >
            {/* STICKY PATIENT HEADER */}
            <Box
                sx={{
                    position: "sticky",
                    top: 0,
                    zIndex: 10,
                    px: 1.5,
                    py: 1.1,
                    borderRadius: "10px",
                    border: "1px solid",
                    borderColor: "neutral.200",
                    backgroundColor: "background.surface",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 1,
                    }}
                >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, minWidth: 0 }}>
                        <Box
                            sx={{
                                width: 34,
                                height: 34,
                                minWidth: 34,
                                borderRadius: "9px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: PRIMARY,
                                backgroundColor: "#f8edfc",
                            }}
                        >
                            <PersonOutlineRoundedIcon sx={{ fontSize: 21 }} />
                        </Box>

                        <Box sx={{ minWidth: 0 }}>
                            <Typography
                                sx={{
                                    fontSize: 14,
                                    fontWeight: 800,
                                    lineHeight: 1.4,
                                    overflowWrap: "anywhere",
                                }}
                            >
                                {consultation?.patient_name || "-"}
                            </Typography>

                            <Typography
                                level="body-xs"
                                sx={{ color: "text.secondary", fontWeight: 600 }}
                            >
                                {consultation?.patient_id || "-"}
                                {" · "}
                                {consultation?.patient_gender === "F"
                                    ? "Female"
                                    : consultation?.patient_gender === "M"
                                        ? "Male"
                                        : "-"}
                            </Typography>
                        </Box>
                    </Box>

                    {status && (
                        <Chip
                            size="sm"
                            variant="soft"
                            color={getStatusColor(status)}
                            sx={{ fontWeight: 700, fontSize: 10, flexShrink: 0 }}
                        >
                            {status.replaceAll("_", " ")}
                        </Chip>
                    )}
                </Box>
            </Box>
            {/* ADMISSION */}
            <Section title="Admission Details">
                <DetailItem
                    icon={BadgeOutlinedIcon}
                    label="Admission No."
                    value={consultation?.admission_id}
                />
                <DetailItem
                    icon={CalendarMonthOutlinedIcon}
                    label="Admission Date"
                    value={formatDate(consultation?.admission_date)}
                />
                <DetailItem
                    icon={MeetingRoomOutlinedIcon}
                    label="Ward"
                    value={consultation?.fb_ns_name}
                />
                <DetailItem
                    icon={BedOutlinedIcon}
                    label="Bed"
                    value={consultation?.fb_bdc_no}
                />
            </Section>

            <Divider sx={{ borderColor: "neutral.200" }} />

            <Divider sx={{ borderColor: "neutral.200" }} />

            {/* DIET */}
            <Section title="Diet & Nutrition">
                <DetailItem
                    icon={RestaurantMenuOutlinedIcon}
                    label="Diet Type"
                    value={consultation?.diet_name}
                />
                <DetailItem
                    icon={LocalFireDepartmentOutlinedIcon}
                    label="Daily Calories"
                    value={
                        consultation?.calories_per_day != null
                            ? `${consultation.calories_per_day} kcal`
                            : "-"
                    }
                />
                <DetailItem
                    icon={FitnessCenterOutlinedIcon}
                    label="Daily Protein"
                    value={
                        consultation?.protein_per_day != null
                            ? `${consultation.protein_per_day} g`
                            : "-"
                    }
                />
                <DetailItem
                    icon={AssignmentIndOutlinedIcon}
                    label="Dietitian"
                    value={consultation?.dietitian_name}
                />
                <DetailItem
                    icon={CalendarMonthOutlinedIcon}
                    label="Start Date"
                    value={formatDate(consultation?.start_date)}
                />

                <DetailItem
                    icon={LocalHospitalOutlinedIcon}
                    label="Consulting Doctor"
                    value={consultation?.doctor_name}
                />

                {consultation?.end_date && (
                    <DetailItem
                        icon={CalendarMonthOutlinedIcon}
                        label="End Date"
                        value={formatDate(consultation?.end_date)}
                    />
                )}
            </Section>

            {consultation?.description && (
                <Box
                    sx={{
                        px: 1,
                        py: 0.8,
                        borderRadius: "8px",
                        backgroundColor: "background.level1",
                    }}
                >
                    <Typography
                        level="body-xs"
                        sx={{ color: "text.tertiary", fontWeight: 700, mb: 0.3 }}
                    >
                        Diet Description
                    </Typography>

                    <Typography
                        level="body-sm"
                        sx={{
                            lineHeight: 1.5,
                            whiteSpace: "pre-wrap",
                            overflowWrap: "anywhere",
                        }}
                    >
                        {consultation.description}
                    </Typography>
                </Box>
            )}

            <Divider sx={{ borderColor: "neutral.200" }} />
            {/* ASSIGNMENT */}
            <Section title="Dietitian Assignment">
                <DetailItem
                    icon={AssignmentIndOutlinedIcon}
                    label="Assignment Status"
                    value={consultation?.assignment_status}
                />
                <DetailItem
                    icon={PersonOutlineRoundedIcon}
                    label="Dietitian"
                    value={consultation?.dietitian_name}
                />
            </Section>

        </Box>
    );
};

export default memo(DietConsultationDetails);