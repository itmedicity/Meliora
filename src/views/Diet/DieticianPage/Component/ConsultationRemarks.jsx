
import React, { useState } from "react";
import {
    Box,
    Typography,
    Divider,
    Button,
    Textarea,
    Tooltip,
} from "@mui/joy";
import NotesIcon from "@mui/icons-material/Notes";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { useSelector } from "react-redux";


const ConsultationRemarks = ({
    consultation,
    onSaveDietitianRemark,
}) => {
    const empId = useSelector(
        (state) => state.LoginUserData.empid
    );

    const [isEditing, setIsEditing] = useState(false);

    const [dietitianRemark, setDietitianRemark] = useState(
        consultation?.dietecian_remarks || ""
    );

    const handleCancel = () => {
        setDietitianRemark(consultation?.dietecian_remarks || "");
        setIsEditing(false);
    };

    const handleSave = () => {
        onSaveDietitianRemark?.(dietitianRemark);
        setIsEditing(false);
    };

    const IsAssignedByMe =
        Number(consultation?.assigned_to) === Number(empId);

    const remarks = [
        {
            title: "Diet Plan Remarks",
            value: consultation?.remarks,
            icon: <NotesIcon />,
            color: "#2563eb",
            background: "#eff6ff",
            editable: false,
        },
        {
            title: "Dietitian Consultation Remarks",
            value: dietitianRemark,
            icon: <PersonOutlineIcon />,
            color: "#16834a",
            background: "#effaf3",
            editable: true,
        },
    ];

    return (
        <Box
            sx={{
                mt: 1.5,
                mb: 1.5,
                display: "flex",
                flexDirection: "column",
                gap: 1,
                width: "100%",
                minWidth: 0,
            }}
        >
            <Typography
                level="title-md"
                sx={{
                    fontWeight: 800,
                    color: "#263238",
                }}
            >
                Consultation Notes
            </Typography>

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "minmax(0, 1fr)",
                        sm: "repeat(2, minmax(0, 1fr))",
                    },
                    gap: 1.5,
                    width: "100%",
                    minWidth: 0,
                }}
            >
                {remarks?.map((item, index) => (
                    <Box
                        key={index}
                        sx={{
                            p: 1.5,
                            borderRadius: "12px",
                            background: item.background,
                            border: `1px solid ${item.color}25`,
                            minHeight: 110,
                            width: "100%",
                            minWidth: 0,
                            boxSizing: "border-box",
                            overflow: "hidden",
                        }}
                    >
                        {/* Header */}
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 1,
                                mb: 1,
                                minWidth: 0,
                            }}
                        >
                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                    minWidth: 0,
                                    flex: 1,
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 30,
                                        height: 30,
                                        minWidth: 30,
                                        borderRadius: "8px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        color: item.color,
                                        background: "#ffffff",
                                    }}
                                >
                                    {item.icon}
                                </Box>

                                <Typography
                                    sx={{
                                        fontSize: 13,
                                        fontWeight: 700,
                                        color: "#263238",
                                        minWidth: 0,
                                        overflowWrap: "anywhere",
                                        lineHeight: 1.4,
                                    }}
                                >
                                    {item.title}
                                </Typography>
                            </Box>

                            {IsAssignedByMe && item.editable && !isEditing && (
                                <Tooltip title="Edit Dietitian Remarks" placement="top" arrow>
                                    <EditRoundedIcon
                                        sx={{
                                            cursor: "pointer",
                                            fontSize: 20,
                                            color: "success.600",
                                            "&:hover": {
                                                color: "success.800",
                                            },
                                        }}
                                        onClick={() => setIsEditing(true)}
                                    />
                                </Tooltip>
                            )}
                        </Box>

                        <Divider
                            sx={{
                                mb: 1,
                                borderColor: `${item.color}25`,
                            }}
                        />

                        {/* Remark Content */}
                        {item.editable && isEditing ? (
                            <Box
                                sx={{
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 1,
                                    width: "100%",
                                    minWidth: 0,
                                }}
                            >
                                <Textarea
                                    minRows={3}
                                    maxRows={6}
                                    value={dietitianRemark}
                                    onChange={(e) =>
                                        setDietitianRemark(e.target.value)
                                    }
                                    placeholder="Enter dietitian consultation remarks..."
                                    size="sm"
                                    sx={{
                                        width: "100%",
                                        minWidth: 0,
                                        boxSizing: "border-box",
                                        overflowWrap: "anywhere",
                                    }}
                                />

                                <Box
                                    sx={{
                                        display: "flex",
                                        justifyContent: "flex-end",
                                        flexWrap: "wrap",
                                        gap: 1,
                                    }}
                                >
                                    <Button
                                        size="sm"
                                        variant="outlined"
                                        color="neutral"
                                        startDecorator={<CloseRoundedIcon />}
                                        onClick={handleCancel}
                                    >
                                        Cancel
                                    </Button>

                                    <Button
                                        size="sm"
                                        color="success"
                                        startDecorator={<SaveRoundedIcon />}
                                        onClick={handleSave}
                                    >
                                        Save
                                    </Button>
                                </Box>
                            </Box>
                        ) : (
                            <Typography
                                sx={{
                                    fontSize: 14,
                                    color: "#263238",
                                    lineHeight: 1.6,
                                    width: "100%",
                                    minWidth: 0,
                                    whiteSpace: "pre-wrap",
                                    overflowWrap: "anywhere",
                                    wordBreak: "break-word",
                                }}
                            >
                                {item.value || "No remarks added."}
                            </Typography>
                        )}
                    </Box>
                ))}
            </Box>
        </Box>
    );
};

export default React.memo(ConsultationRemarks);
