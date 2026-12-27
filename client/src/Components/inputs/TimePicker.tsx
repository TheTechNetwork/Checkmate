import { MobileTimePicker } from "@mui/x-date-pickers/MobileTimePicker";
import type { MobileTimePickerProps } from "@mui/x-date-pickers/MobileTimePicker";
import { useTheme } from "@mui/material/styles";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { FieldLabel } from "./FieldLabel";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { INPUT_BASE_HEIGHT, LAYOUT } from "@/Utils/Theme/constants";
import { useSelector } from "react-redux";
import type { RootState } from "@/Types/state";

interface TimePickerComponentProps extends Omit<MobileTimePickerProps, "label"> {
	fieldLabel?: string;
	required?: boolean;
	error?: boolean;
	helperText?: string;
}

export const TimePickerComponent = ({
	fieldLabel,
	required,
	error,
	helperText,
	...props
}: TimePickerComponentProps) => {
	const theme = useTheme();
	const timeFormat = useSelector((state: RootState) => state.ui.timeFormat);

	const picker = (
		<LocalizationProvider dateAdapter={AdapterDayjs}>
			<MobileTimePicker
				ampm={timeFormat === "12h"}
				{...props}
				slotProps={{
					textField: {
						sx: {
							width: "fit-content",
							"& .MuiPickersOutlinedInput-root": {
								backgroundColor: theme.palette.background.paper,
								pl: 0,
							},
							"& .MuiPickersInputBase-sectionsContainer": {
								alignItems: "center",
								minHeight: INPUT_BASE_HEIGHT,
								p: 0,
								px: theme.spacing(LAYOUT.XS_PLUS),
							},
							"& fieldset": {
								borderColor: error ? theme.palette.error.main : theme.palette.divider,
								borderRadius: theme.shape.borderRadius,
							},
							"&:not(:has(.Mui-disabled)):not(:has(.Mui-error)) .MuiPickersOutlinedInput-root:not(.Mui-focused):hover fieldset":
								{
									borderColor: error ? theme.palette.error.main : theme.palette.divider,
								},
						},
					},
					...props.slotProps,
				}}
			/>
		</LocalizationProvider>
	);

	return (
		<Stack spacing={theme.spacing(LAYOUT.XXS)}>
			{fieldLabel && <FieldLabel required={required}>{fieldLabel}</FieldLabel>}
			{picker}
			{helperText && (
				<Typography
					variant="caption"
					color={error ? "error" : "text.secondary"}
				>
					{helperText}
				</Typography>
			)}
		</Stack>
	);
};
