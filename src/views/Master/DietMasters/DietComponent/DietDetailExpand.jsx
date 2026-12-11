
import React, { memo, useEffect, useState } from 'react'
import { Box, Typography } from '@mui/joy'

const DietDetailExpand = ({
    children,
    sx = {},
    name,
    status = false,
    condition = false
}) => {

    const [open, setOpen] = useState(status)

    useEffect(() => {
        setOpen(false)
    }, [condition])

    return (
        <Box
            sx={{
                width: '100%',
                border: '1px solid #9393938c',
                borderRadius: 5,
                transition: 'border-color 0.2s ease',
                mb: 1,
                display: 'flex',
                flexDirection: 'column',

                // Expanded height
                ...(condition && open
                    ? {
                        height: '80%',
                        minHeight: 0
                    }
                    : {}),

                ...sx
            }}
        >
            {/* HEADER */}
            <Box
                onClick={condition ? () => setOpen(p => !p) : undefined}
                sx={{
                    height: 30,
                    minHeight: 30,
                    display: 'flex',
                    alignItems: 'center',
                    px: 1,
                    fontSize: 12,
                    fontWeight: 600,
                    boxShadow: 'md',
                    bgcolor: '#fff',
                    position: 'sticky',
                    top: 0,
                    zIndex: 10,
                    cursor: condition ? 'pointer' : 'default',
                    borderRadius: 'inherit'
                }}
            >
                <Typography fontSize={12}>
                    {name}
                </Typography>
            </Box>

            {/* EXPANDABLE CONTENT */}
            <Box
                sx={{
                    display: open ? 'block' : 'none',
                    flex: 1,
                    minHeight: 0,
                    overflowY: 'auto',
                    overflowX: 'hidden',
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none',

                    '&::-webkit-scrollbar': {
                        display: 'none'
                    }
                }}
            >
                {children}
            </Box>
        </Box>
    )
}

export default memo(DietDetailExpand)
