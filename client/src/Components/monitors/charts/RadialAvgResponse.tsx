import { BaseChart, Icon } from "@/Components/design-elements";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Gauge } from "lucide-react";
import { PolarAngleAxis, RadialBarChart, RadialBar, ResponsiveContainer } from "recharts";

import { useTranslation } from "react-i18next";
import { getResponseTimeColor } from "@/Utils/MonitorUtils";
import { useTheme } from "@mui/material/styles";
import { formatMs } from "@/Utils/TimeUtils";

export const RadialAvgResponse = ({ avg, max }: { avg: number; max: number }) => {
	const { t } = useTranslation();
	const theme = useTheme();
	const palette = getResponseTimeColor(avg);
	const chartData = [{ name: "avg", value: avg, fill: theme.palette[palette].main }];
	const msg: Record<string, string> = {
		success: "Excellent",
		warning: "Average",
		error: "Poor",
	};

	return (
		<BaseChart
			icon={
				<Icon
					icon={Gauge}
					size={20}
				/>
			}
			title={t("common.charts.labels.averageResponseTime")}
		>
			<Stack
				height="100%"
				position={"relative"}
				justifyContent={"flex-end"}
			>
				<ResponsiveContainer
					width="100%"
					height={155}
				>
					<RadialBarChart
						cy="100%"
						data={chartData}
						startAngle={180}
						endAngle={0}
						innerRadius={"120%"}
						outerRadius={"200%"}
					>
						<PolarAngleAxis
							type="number"
							domain={[0, Math.max(avg, max - avg)]}
							tick={false}
							axisLine={false}
						/>
						<RadialBar
							dataKey="value"
							barSize={23}
							background={{ fill: theme.palette.action.disabledBackground }}
						/>
					</RadialBarChart>
				</ResponsiveContainer>
				<Stack
					direction={"row"}
					justifyContent={"space-between"}
				>
					<Typography variant="body2">{t("common.charts.labels.low")}</Typography>
					<Typography variant="body2">{t("common.charts.labels.high")}</Typography>
				</Stack>
				<Stack
					position="absolute"
					top={"50%"}
					right={"50%"}
					sx={{
						transform: "translate(50%, 0%)",
					}}
				>
					<Typography
						variant="eyebrow"
						color={theme.palette[palette].main}
						textAlign={"center"}
					>
						{msg[palette]}
					</Typography>
					<Typography
						variant="h1"
						textAlign={"center"}
					>
						{formatMs(avg)}
					</Typography>
				</Stack>
			</Stack>
		</BaseChart>
	);
};
