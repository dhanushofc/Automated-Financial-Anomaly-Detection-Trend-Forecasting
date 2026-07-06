const DASHBOARD_DATA = {
  "etlStats": {
    "raw_tx_records": 2203,
    "raw_macro_records": 523,
    "duplicates_removed": 10,
    "negative_values_removed": 7,
    "null_values_imputed": 30,
    "validation_errors": 47
  },
  "systemBreakdown": {
    "ACH": {
      "Volume": 5190867,
      "Value_M_USD": 7819.27
    },
    "Card": {
      "Volume": 16162704,
      "Value_M_USD": 1616.92
    },
    "RTGS": {
      "Volume": 967347,
      "Value_M_USD": 32279.025
    }
  },
  "exceptions": [
    {
      "Date": "2024-12-27",
      "Volume": 38973,
      "Predicted_Volume": 29339.883254028617,
      "Severity": "WARNING",
      "Description": "Volume spike: volume significantly above expected baseline."
    },
    {
      "Date": "2025-03-10",
      "Volume": 10326,
      "Predicted_Volume": 38656.400794634574,
      "Severity": "CRITICAL",
      "Description": "Systemic drop: volume significantly below baseline."
    },
    {
      "Date": "2025-03-17",
      "Volume": 36392,
      "Predicted_Volume": 17269.795899513614,
      "Severity": "WARNING",
      "Description": "Volume spike: volume significantly above expected baseline."
    },
    {
      "Date": "2025-06-28",
      "Volume": 4596,
      "Predicted_Volume": 17417.77165543374,
      "Severity": "CRITICAL",
      "Description": "Systemic drop: volume significantly below baseline."
    },
    {
      "Date": "2025-10-10",
      "Volume": 17823,
      "Predicted_Volume": 37957.91691471476,
      "Severity": "CRITICAL",
      "Description": "Systemic drop: volume significantly below baseline."
    },
    {
      "Date": "2025-10-11",
      "Volume": 6716,
      "Predicted_Volume": 17070.020509251615,
      "Severity": "CRITICAL",
      "Description": "Systemic drop: volume significantly below baseline."
    },
    {
      "Date": "2025-10-13",
      "Volume": 17458,
      "Predicted_Volume": 39736.01592940302,
      "Severity": "CRITICAL",
      "Description": "Systemic drop: volume significantly below baseline."
    },
    {
      "Date": "2025-10-17",
      "Volume": 39042,
      "Predicted_Volume": 24472.521679255842,
      "Severity": "WARNING",
      "Description": "Volume spike: volume significantly above expected baseline."
    },
    {
      "Date": "2025-10-20",
      "Volume": 38825,
      "Predicted_Volume": 22697.8111510446,
      "Severity": "WARNING",
      "Description": "Volume spike: volume significantly above expected baseline."
    },
    {
      "Date": "2025-11-26",
      "Volume": 28603,
      "Predicted_Volume": 39066.5701696214,
      "Severity": "CRITICAL",
      "Description": "Systemic drop: volume significantly below baseline."
    }
  ],
  "validationErrors": [
    {
      "Date": "2024-04-06",
      "System": "ACH",
      "Field": "Record",
      "ErrorType": "Duplicate Row",
      "OffendingValue": "Volume=3299.0, Value=5.17"
    },
    {
      "Date": "2024-04-27",
      "System": "RTGS",
      "Field": "Record",
      "ErrorType": "Duplicate Row",
      "OffendingValue": "Volume=565.0, Value=21.58"
    },
    {
      "Date": "2024-06-12",
      "System": "ACH",
      "Field": "Record",
      "ErrorType": "Duplicate Row",
      "OffendingValue": "Volume=8497.0, Value=11.72"
    },
    {
      "Date": "2025-02-03",
      "System": "RTGS",
      "Field": "Record",
      "ErrorType": "Duplicate Row",
      "OffendingValue": "Volume=1502.0, Value=54.93"
    },
    {
      "Date": "2025-05-22",
      "System": "RTGS",
      "Field": "Record",
      "ErrorType": "Duplicate Row",
      "OffendingValue": "Volume=1671.0, Value=51.39"
    },
    {
      "Date": "2025-05-28",
      "System": "Card",
      "Field": "Record",
      "ErrorType": "Duplicate Row",
      "OffendingValue": "Volume=28065.0, Value=2.52"
    },
    {
      "Date": "2025-09-30",
      "System": "Card",
      "Field": "Record",
      "ErrorType": "Duplicate Row",
      "OffendingValue": "Volume=26704.0, Value=3.12"
    },
    {
      "Date": "2025-10-25",
      "System": "Card",
      "Field": "Record",
      "ErrorType": "Duplicate Row",
      "OffendingValue": "Volume=11952.0, Value=1.15"
    },
    {
      "Date": "2025-10-28",
      "System": "Card",
      "Field": "Record",
      "ErrorType": "Duplicate Row",
      "OffendingValue": "Volume=27315.0, Value=2.75"
    },
    {
      "Date": "2025-11-07",
      "System": "Card",
      "Field": "Record",
      "ErrorType": "Duplicate Row",
      "OffendingValue": "Volume=27064.0, Value=2.71"
    },
    {
      "Date": "2024-07-04",
      "System": "RTGS",
      "Field": "Volume",
      "ErrorType": "Negative Value Rejected",
      "OffendingValue": "-1491.0"
    },
    {
      "Date": "2024-09-11",
      "System": "RTGS",
      "Field": "Volume",
      "ErrorType": "Negative Value Rejected",
      "OffendingValue": "-1557.0"
    },
    {
      "Date": "2025-02-09",
      "System": "RTGS",
      "Field": "Volume",
      "ErrorType": "Negative Value Rejected",
      "OffendingValue": "-629.0"
    },
    {
      "Date": "2025-03-10",
      "System": "Card",
      "Field": "Volume",
      "ErrorType": "Negative Value Rejected",
      "OffendingValue": "-27870.0"
    },
    {
      "Date": "2025-06-28",
      "System": "Card",
      "Field": "Volume",
      "ErrorType": "Negative Value Rejected",
      "OffendingValue": "-10528.0"
    },
    {
      "Date": "2025-08-31",
      "System": "RTGS",
      "Field": "Volume",
      "ErrorType": "Negative Value Rejected",
      "OffendingValue": "-698.0"
    },
    {
      "Date": "2025-11-26",
      "System": "ACH",
      "Field": "Volume",
      "ErrorType": "Negative Value Rejected",
      "OffendingValue": "-8422.0"
    },
    {
      "Date": "2024-03-15",
      "System": "Card",
      "Field": "Volume",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2024-05-12",
      "System": "RTGS",
      "Field": "Value_M_USD",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2024-05-12",
      "System": "ACH",
      "Field": "Volume",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2024-05-17",
      "System": "Card",
      "Field": "Value_M_USD",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2024-05-27",
      "System": "RTGS",
      "Field": "Value_M_USD",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2024-07-29",
      "System": "ACH",
      "Field": "Volume",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2024-08-12",
      "System": "Card",
      "Field": "Volume",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2024-08-31",
      "System": "ACH",
      "Field": "Value_M_USD",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2024-09-24",
      "System": "ACH",
      "Field": "Volume",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2024-09-29",
      "System": "Card",
      "Field": "Volume",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2024-11-08",
      "System": "RTGS",
      "Field": "Value_M_USD",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2024-12-10",
      "System": "ACH",
      "Field": "Value_M_USD",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2024-12-17",
      "System": "Card",
      "Field": "Volume",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2024-12-20",
      "System": "Card",
      "Field": "Volume",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2024-12-23",
      "System": "Card",
      "Field": "Volume",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2025-01-06",
      "System": "RTGS",
      "Field": "Volume",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2025-01-30",
      "System": "ACH",
      "Field": "Value_M_USD",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2025-02-19",
      "System": "Card",
      "Field": "Volume",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2025-03-05",
      "System": "Card",
      "Field": "Value_M_USD",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2025-03-09",
      "System": "ACH",
      "Field": "Value_M_USD",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2025-05-11",
      "System": "RTGS",
      "Field": "Value_M_USD",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2025-07-04",
      "System": "ACH",
      "Field": "Volume",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2025-08-02",
      "System": "ACH",
      "Field": "Volume",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2025-09-26",
      "System": "ACH",
      "Field": "Volume",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2025-10-23",
      "System": "Card",
      "Field": "Volume",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2025-10-31",
      "System": "Card",
      "Field": "Value_M_USD",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2025-11-03",
      "System": "RTGS",
      "Field": "Value_M_USD",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2025-11-13",
      "System": "ACH",
      "Field": "Volume",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2025-12-26",
      "System": "RTGS",
      "Field": "Value_M_USD",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    },
    {
      "Date": "2025-12-29",
      "System": "ACH",
      "Field": "Volume",
      "ErrorType": "Missing Value Imputed",
      "OffendingValue": NaN
    }
  ],
  "chartData": [
    {
      "Date": "2024-01-08",
      "Volume": 35726,
      "Value_M_USD": 66.37,
      "Predicted_Volume": 35574.75030528134,
      "Lower_Threshold": 27098.08422123383,
      "Upper_Threshold": 44051.41638932885,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-01-09",
      "Volume": 33156,
      "Value_M_USD": 63.39,
      "Predicted_Volume": 34563.96259503462,
      "Lower_Threshold": 26087.29651098711,
      "Upper_Threshold": 43040.62867908213,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-01-10",
      "Volume": 34996,
      "Value_M_USD": 69.17,
      "Predicted_Volume": 34897.50877302387,
      "Lower_Threshold": 26420.842688976354,
      "Upper_Threshold": 43374.17485707138,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-01-11",
      "Volume": 35320,
      "Value_M_USD": 63.03,
      "Predicted_Volume": 35358.2908166027,
      "Lower_Threshold": 26881.624732555185,
      "Upper_Threshold": 43834.95690065021,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-01-12",
      "Volume": 33173,
      "Value_M_USD": 63.31999999999999,
      "Predicted_Volume": 34007.82170227751,
      "Lower_Threshold": 25531.15561823,
      "Upper_Threshold": 42484.48778632503,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-01-13",
      "Volume": 13332,
      "Value_M_USD": 26.03,
      "Predicted_Volume": 15863.97981251352,
      "Lower_Threshold": 7387.313728466008,
      "Upper_Threshold": 24340.645896561033,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-01-14",
      "Volume": 14215,
      "Value_M_USD": 26.76,
      "Predicted_Volume": 13133.697815708765,
      "Lower_Threshold": 4657.031731661253,
      "Upper_Threshold": 21610.363899756278,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-01-15",
      "Volume": 34896,
      "Value_M_USD": 62.65,
      "Predicted_Volume": 36308.087991046435,
      "Lower_Threshold": 27831.421906998923,
      "Upper_Threshold": 44784.75407509395,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-01-16",
      "Volume": 34430,
      "Value_M_USD": 63.0,
      "Predicted_Volume": 34075.10393742337,
      "Lower_Threshold": 25598.43785337586,
      "Upper_Threshold": 42551.77002147089,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-01-17",
      "Volume": 36152,
      "Value_M_USD": 66.79,
      "Predicted_Volume": 36244.453399952516,
      "Lower_Threshold": 27767.787315905003,
      "Upper_Threshold": 44721.119484000024,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-01-18",
      "Volume": 35428,
      "Value_M_USD": 59.84,
      "Predicted_Volume": 35472.3156978479,
      "Lower_Threshold": 26995.64961380039,
      "Upper_Threshold": 43948.98178189542,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-01-19",
      "Volume": 34118,
      "Value_M_USD": 60.69,
      "Predicted_Volume": 32753.40824390438,
      "Lower_Threshold": 24276.74215985687,
      "Upper_Threshold": 41230.074327951894,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-01-20",
      "Volume": 13764,
      "Value_M_USD": 26.759999999999998,
      "Predicted_Volume": 15526.849735339965,
      "Lower_Threshold": 7050.183651292453,
      "Upper_Threshold": 24003.515819387478,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-01-21",
      "Volume": 13441,
      "Value_M_USD": 25.82,
      "Predicted_Volume": 14148.249999670079,
      "Lower_Threshold": 5671.583915622567,
      "Upper_Threshold": 22624.91608371759,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-01-22",
      "Volume": 34622,
      "Value_M_USD": 61.76,
      "Predicted_Volume": 35659.50732594058,
      "Lower_Threshold": 27182.84124189307,
      "Upper_Threshold": 44136.1734099881,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-01-23",
      "Volume": 34232,
      "Value_M_USD": 60.239999999999995,
      "Predicted_Volume": 35012.370504003404,
      "Lower_Threshold": 26535.70441995589,
      "Upper_Threshold": 43489.03658805092,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-01-24",
      "Volume": 35245,
      "Value_M_USD": 62.02,
      "Predicted_Volume": 37201.41177711504,
      "Lower_Threshold": 28724.74569306753,
      "Upper_Threshold": 45678.07786116256,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-01-25",
      "Volume": 34704,
      "Value_M_USD": 67.14,
      "Predicted_Volume": 35549.680543039416,
      "Lower_Threshold": 27073.014458991904,
      "Upper_Threshold": 44026.346627086925,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-01-26",
      "Volume": 35699,
      "Value_M_USD": 64.35000000000001,
      "Predicted_Volume": 33494.68576875412,
      "Lower_Threshold": 25018.019684706607,
      "Upper_Threshold": 41971.35185280163,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-01-27",
      "Volume": 13332,
      "Value_M_USD": 27.44,
      "Predicted_Volume": 15944.484810331269,
      "Lower_Threshold": 7467.818726283756,
      "Upper_Threshold": 24421.15089437878,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-01-28",
      "Volume": 14343,
      "Value_M_USD": 27.59,
      "Predicted_Volume": 13809.981727161758,
      "Lower_Threshold": 5333.315643114245,
      "Upper_Threshold": 22286.64781120927,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-01-29",
      "Volume": 33240,
      "Value_M_USD": 59.61,
      "Predicted_Volume": 35422.788586366856,
      "Lower_Threshold": 26946.122502319344,
      "Upper_Threshold": 43899.45467041437,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-01-30",
      "Volume": 33514,
      "Value_M_USD": 66.3,
      "Predicted_Volume": 34909.49313169932,
      "Lower_Threshold": 26432.827047651805,
      "Upper_Threshold": 43386.159215746826,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-01-31",
      "Volume": 35194,
      "Value_M_USD": 62.04,
      "Predicted_Volume": 36372.628007597035,
      "Lower_Threshold": 27895.961923549523,
      "Upper_Threshold": 44849.29409164455,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-01",
      "Volume": 32815,
      "Value_M_USD": 69.28999999999999,
      "Predicted_Volume": 34907.64689409952,
      "Lower_Threshold": 26430.980810052006,
      "Upper_Threshold": 43384.312978147034,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-02",
      "Volume": 33369,
      "Value_M_USD": 62.7,
      "Predicted_Volume": 34734.53333990196,
      "Lower_Threshold": 26257.867255854446,
      "Upper_Threshold": 43211.19942394947,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-03",
      "Volume": 13890,
      "Value_M_USD": 26.4,
      "Predicted_Volume": 15526.443380139657,
      "Lower_Threshold": 7049.777296092145,
      "Upper_Threshold": 24003.109464187168,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-04",
      "Volume": 12789,
      "Value_M_USD": 27.05,
      "Predicted_Volume": 14442.010747115699,
      "Lower_Threshold": 5965.3446630681865,
      "Upper_Threshold": 22918.67683116321,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-05",
      "Volume": 32034,
      "Value_M_USD": 60.77,
      "Predicted_Volume": 34646.961943496906,
      "Lower_Threshold": 26170.295859449394,
      "Upper_Threshold": 43123.628027544415,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-06",
      "Volume": 35749,
      "Value_M_USD": 63.26,
      "Predicted_Volume": 34489.82408474279,
      "Lower_Threshold": 26013.158000695275,
      "Upper_Threshold": 42966.490168790304,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-07",
      "Volume": 35156,
      "Value_M_USD": 65.1,
      "Predicted_Volume": 36548.76234449579,
      "Lower_Threshold": 28072.09626044828,
      "Upper_Threshold": 45025.42842854331,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-08",
      "Volume": 35212,
      "Value_M_USD": 63.18,
      "Predicted_Volume": 33764.11829440822,
      "Lower_Threshold": 25287.452210360705,
      "Upper_Threshold": 42240.78437845573,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-09",
      "Volume": 32863,
      "Value_M_USD": 63.269999999999996,
      "Predicted_Volume": 32959.20282378924,
      "Lower_Threshold": 24482.536739741725,
      "Upper_Threshold": 41435.868907836746,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-10",
      "Volume": 14866,
      "Value_M_USD": 26.2,
      "Predicted_Volume": 16113.888461550583,
      "Lower_Threshold": 7637.222377503071,
      "Upper_Threshold": 24590.554545598097,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-11",
      "Volume": 13583,
      "Value_M_USD": 26.959999999999997,
      "Predicted_Volume": 13088.8550125168,
      "Lower_Threshold": 4612.188928469288,
      "Upper_Threshold": 21565.521096564313,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-12",
      "Volume": 34501,
      "Value_M_USD": 64.09,
      "Predicted_Volume": 33461.89513419121,
      "Lower_Threshold": 24985.2290501437,
      "Upper_Threshold": 41938.56121823873,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-13",
      "Volume": 31955,
      "Value_M_USD": 64.1,
      "Predicted_Volume": 36053.17250205384,
      "Lower_Threshold": 27576.50641800633,
      "Upper_Threshold": 44529.83858610135,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-14",
      "Volume": 35566,
      "Value_M_USD": 69.35,
      "Predicted_Volume": 36417.27071198337,
      "Lower_Threshold": 27940.60462793586,
      "Upper_Threshold": 44893.93679603089,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-15",
      "Volume": 34105,
      "Value_M_USD": 63.03,
      "Predicted_Volume": 35251.62240670465,
      "Lower_Threshold": 26774.956322657137,
      "Upper_Threshold": 43728.288490752166,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-16",
      "Volume": 35040,
      "Value_M_USD": 70.78999999999999,
      "Predicted_Volume": 32557.452347366943,
      "Lower_Threshold": 24080.78626331943,
      "Upper_Threshold": 41034.118431414456,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-17",
      "Volume": 14093,
      "Value_M_USD": 26.24,
      "Predicted_Volume": 16793.12219365908,
      "Lower_Threshold": 8316.456109611569,
      "Upper_Threshold": 25269.788277706593,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-18",
      "Volume": 13416,
      "Value_M_USD": 24.349999999999998,
      "Predicted_Volume": 13970.936648254465,
      "Lower_Threshold": 5494.270564206952,
      "Upper_Threshold": 22447.602732301977,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-19",
      "Volume": 35771,
      "Value_M_USD": 67.46,
      "Predicted_Volume": 35536.90281352354,
      "Lower_Threshold": 27060.23672947603,
      "Upper_Threshold": 44013.56889757105,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-20",
      "Volume": 35578,
      "Value_M_USD": 68.72,
      "Predicted_Volume": 33171.2182220176,
      "Lower_Threshold": 24694.552137970084,
      "Upper_Threshold": 41647.88430606511,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-21",
      "Volume": 34491,
      "Value_M_USD": 66.57,
      "Predicted_Volume": 36837.081642952864,
      "Lower_Threshold": 28360.41555890535,
      "Upper_Threshold": 45313.74772700037,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-22",
      "Volume": 35096,
      "Value_M_USD": 64.07000000000001,
      "Predicted_Volume": 34547.32864281498,
      "Lower_Threshold": 26070.662558767468,
      "Upper_Threshold": 43023.9947268625,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-23",
      "Volume": 34107,
      "Value_M_USD": 69.68,
      "Predicted_Volume": 33991.82902852181,
      "Lower_Threshold": 25515.162944474298,
      "Upper_Threshold": 42468.49511256932,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-24",
      "Volume": 14402,
      "Value_M_USD": 25.03,
      "Predicted_Volume": 16086.21032389475,
      "Lower_Threshold": 7609.544239847237,
      "Upper_Threshold": 24562.87640794226,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-25",
      "Volume": 14577,
      "Value_M_USD": 26.490000000000002,
      "Predicted_Volume": 13520.937397663187,
      "Lower_Threshold": 5044.271313615674,
      "Upper_Threshold": 21997.6034817107,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-26",
      "Volume": 35494,
      "Value_M_USD": 60.669999999999995,
      "Predicted_Volume": 36260.6416289045,
      "Lower_Threshold": 27783.97554485699,
      "Upper_Threshold": 44737.30771295201,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-27",
      "Volume": 35755,
      "Value_M_USD": 71.85,
      "Predicted_Volume": 35774.906771426104,
      "Lower_Threshold": 27298.24068737859,
      "Upper_Threshold": 44251.57285547361,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-28",
      "Volume": 34940,
      "Value_M_USD": 67.11,
      "Predicted_Volume": 35685.589585279595,
      "Lower_Threshold": 27208.923501232082,
      "Upper_Threshold": 44162.2556693271,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-02-29",
      "Volume": 34348,
      "Value_M_USD": 68.72,
      "Predicted_Volume": 35035.5311775842,
      "Lower_Threshold": 26558.865093536686,
      "Upper_Threshold": 43512.19726163171,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-01",
      "Volume": 36769,
      "Value_M_USD": 60.93,
      "Predicted_Volume": 33044.044235086556,
      "Lower_Threshold": 24567.378151039044,
      "Upper_Threshold": 41520.71031913407,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-02",
      "Volume": 14296,
      "Value_M_USD": 23.29,
      "Predicted_Volume": 16028.044586747044,
      "Lower_Threshold": 7551.378502699532,
      "Upper_Threshold": 24504.710670794557,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-03",
      "Volume": 13943,
      "Value_M_USD": 26.87,
      "Predicted_Volume": 14386.535326991896,
      "Lower_Threshold": 5909.869242944384,
      "Upper_Threshold": 22863.20141103941,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-04",
      "Volume": 35750,
      "Value_M_USD": 68.7,
      "Predicted_Volume": 35966.294483925034,
      "Lower_Threshold": 27489.62839987752,
      "Upper_Threshold": 44442.96056797255,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-05",
      "Volume": 36430,
      "Value_M_USD": 58.08,
      "Predicted_Volume": 35813.75345095663,
      "Lower_Threshold": 27337.08736690912,
      "Upper_Threshold": 44290.41953500414,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-06",
      "Volume": 37441,
      "Value_M_USD": 63.89,
      "Predicted_Volume": 36022.45878610991,
      "Lower_Threshold": 27545.7927020624,
      "Upper_Threshold": 44499.12487015742,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-07",
      "Volume": 34728,
      "Value_M_USD": 66.64,
      "Predicted_Volume": 34447.36813587279,
      "Lower_Threshold": 25970.70205182528,
      "Upper_Threshold": 42924.0342199203,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-08",
      "Volume": 34702,
      "Value_M_USD": 63.47,
      "Predicted_Volume": 35166.99320957977,
      "Lower_Threshold": 26690.327125532258,
      "Upper_Threshold": 43643.65929362728,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-09",
      "Volume": 14558,
      "Value_M_USD": 24.150000000000002,
      "Predicted_Volume": 15816.257626851848,
      "Lower_Threshold": 7339.591542804335,
      "Upper_Threshold": 24292.923710899362,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-10",
      "Volume": 14554,
      "Value_M_USD": 26.880000000000003,
      "Predicted_Volume": 13585.65860563441,
      "Lower_Threshold": 5108.992521586897,
      "Upper_Threshold": 22062.324689681922,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-11",
      "Volume": 36830,
      "Value_M_USD": 68.16,
      "Predicted_Volume": 35892.130390471204,
      "Lower_Threshold": 27415.46430642369,
      "Upper_Threshold": 44368.79647451872,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-12",
      "Volume": 35801,
      "Value_M_USD": 71.6,
      "Predicted_Volume": 36190.91290062212,
      "Lower_Threshold": 27714.246816574607,
      "Upper_Threshold": 44667.57898466963,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-13",
      "Volume": 34737,
      "Value_M_USD": 66.03999999999999,
      "Predicted_Volume": 37894.69330587236,
      "Lower_Threshold": 29418.027221824846,
      "Upper_Threshold": 46371.359389919875,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-14",
      "Volume": 35859,
      "Value_M_USD": 67.33,
      "Predicted_Volume": 34569.55471287487,
      "Lower_Threshold": 26092.88862882736,
      "Upper_Threshold": 43046.22079692238,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-15",
      "Volume": 27472,
      "Value_M_USD": 65.88,
      "Predicted_Volume": 33343.45553961317,
      "Lower_Threshold": 24866.789455565657,
      "Upper_Threshold": 41820.121623660685,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-16",
      "Volume": 13057,
      "Value_M_USD": 25.6,
      "Predicted_Volume": 16157.900735172858,
      "Lower_Threshold": 7681.234651125345,
      "Upper_Threshold": 24634.56681922037,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-17",
      "Volume": 13786,
      "Value_M_USD": 29.25,
      "Predicted_Volume": 13855.961067728917,
      "Lower_Threshold": 5379.294983681404,
      "Upper_Threshold": 22332.62715177643,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-18",
      "Volume": 33895,
      "Value_M_USD": 69.65,
      "Predicted_Volume": 37223.792482620345,
      "Lower_Threshold": 28747.126398572833,
      "Upper_Threshold": 45700.45856666786,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-19",
      "Volume": 33508,
      "Value_M_USD": 69.61,
      "Predicted_Volume": 36269.45369809772,
      "Lower_Threshold": 27792.78761405021,
      "Upper_Threshold": 44746.11978214524,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-20",
      "Volume": 36488,
      "Value_M_USD": 67.03999999999999,
      "Predicted_Volume": 36190.138781981696,
      "Lower_Threshold": 27713.472697934183,
      "Upper_Threshold": 44666.80486602921,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-21",
      "Volume": 34496,
      "Value_M_USD": 71.6,
      "Predicted_Volume": 36013.97024737458,
      "Lower_Threshold": 27537.304163327066,
      "Upper_Threshold": 44490.636331422094,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-22",
      "Volume": 34693,
      "Value_M_USD": 59.93000000000001,
      "Predicted_Volume": 28393.680104333645,
      "Lower_Threshold": 19917.014020286133,
      "Upper_Threshold": 36870.346188381154,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-23",
      "Volume": 14831,
      "Value_M_USD": 24.7,
      "Predicted_Volume": 15176.986218135627,
      "Lower_Threshold": 6700.320134088115,
      "Upper_Threshold": 23653.652302183138,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-24",
      "Volume": 13349,
      "Value_M_USD": 25.529999999999998,
      "Predicted_Volume": 13697.879417256205,
      "Lower_Threshold": 5221.213333208692,
      "Upper_Threshold": 22174.545501303717,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-25",
      "Volume": 34864,
      "Value_M_USD": 66.03,
      "Predicted_Volume": 34703.03573012033,
      "Lower_Threshold": 26226.36964607282,
      "Upper_Threshold": 43179.70181416784,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-26",
      "Volume": 34738,
      "Value_M_USD": 67.98,
      "Predicted_Volume": 33974.26501147114,
      "Lower_Threshold": 25497.59892742363,
      "Upper_Threshold": 42450.93109551865,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-27",
      "Volume": 34168,
      "Value_M_USD": 66.24,
      "Predicted_Volume": 37153.829367234655,
      "Lower_Threshold": 28677.163283187143,
      "Upper_Threshold": 45630.49545128217,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-28",
      "Volume": 33858,
      "Value_M_USD": 68.73,
      "Predicted_Volume": 34495.54534250215,
      "Lower_Threshold": 26018.879258454635,
      "Upper_Threshold": 42972.211426549664,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-29",
      "Volume": 34968,
      "Value_M_USD": 66.5,
      "Predicted_Volume": 33509.95138130508,
      "Lower_Threshold": 25033.285297257567,
      "Upper_Threshold": 41986.617465352596,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-30",
      "Volume": 14998,
      "Value_M_USD": 24.560000000000002,
      "Predicted_Volume": 16430.989925805672,
      "Lower_Threshold": 7954.32384175816,
      "Upper_Threshold": 24907.656009853185,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-03-31",
      "Volume": 13309,
      "Value_M_USD": 25.35,
      "Predicted_Volume": 13411.706901690086,
      "Lower_Threshold": 4935.0408176425735,
      "Upper_Threshold": 21888.3729857376,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-01",
      "Volume": 37331,
      "Value_M_USD": 67.43,
      "Predicted_Volume": 35478.709714395285,
      "Lower_Threshold": 27002.043630347773,
      "Upper_Threshold": 43955.375798442794,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-02",
      "Volume": 33990,
      "Value_M_USD": 69.04,
      "Predicted_Volume": 34996.03337118253,
      "Lower_Threshold": 26519.367287135017,
      "Upper_Threshold": 43472.699455230046,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-03",
      "Volume": 35916,
      "Value_M_USD": 65.28,
      "Predicted_Volume": 35501.35626466299,
      "Lower_Threshold": 27024.690180615475,
      "Upper_Threshold": 43978.022348710496,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-04",
      "Volume": 36281,
      "Value_M_USD": 65.06,
      "Predicted_Volume": 33851.52655978383,
      "Lower_Threshold": 25374.860475736317,
      "Upper_Threshold": 42328.19264383134,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-05",
      "Volume": 33668,
      "Value_M_USD": 63.58,
      "Predicted_Volume": 33724.03739111942,
      "Lower_Threshold": 25247.371307071906,
      "Upper_Threshold": 42200.70347516693,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-06",
      "Volume": 13351,
      "Value_M_USD": 26.21,
      "Predicted_Volume": 16534.765429921325,
      "Lower_Threshold": 8058.099345873812,
      "Upper_Threshold": 25011.431513968837,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-07",
      "Volume": 14136,
      "Value_M_USD": 26.68,
      "Predicted_Volume": 13176.121983589608,
      "Lower_Threshold": 4699.455899542096,
      "Upper_Threshold": 21652.78806763712,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-08",
      "Volume": 37279,
      "Value_M_USD": 65.75,
      "Predicted_Volume": 37181.65552689484,
      "Lower_Threshold": 28704.98944284733,
      "Upper_Threshold": 45658.32161094235,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-09",
      "Volume": 36056,
      "Value_M_USD": 69.15,
      "Predicted_Volume": 34389.0065200745,
      "Lower_Threshold": 25912.34043602699,
      "Upper_Threshold": 42865.67260412201,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-10",
      "Volume": 34669,
      "Value_M_USD": 71.44,
      "Predicted_Volume": 36793.01610947008,
      "Lower_Threshold": 28316.35002542257,
      "Upper_Threshold": 45269.6821935176,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-11",
      "Volume": 34380,
      "Value_M_USD": 64.11,
      "Predicted_Volume": 35856.04120996086,
      "Lower_Threshold": 27379.375125913346,
      "Upper_Threshold": 44332.707294008374,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-12",
      "Volume": 34878,
      "Value_M_USD": 63.04,
      "Predicted_Volume": 32587.49557192598,
      "Lower_Threshold": 24110.82948787847,
      "Upper_Threshold": 41064.1616559735,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-13",
      "Volume": 14177,
      "Value_M_USD": 26.119999999999997,
      "Predicted_Volume": 15079.718778442973,
      "Lower_Threshold": 6603.052694395461,
      "Upper_Threshold": 23556.384862490486,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-14",
      "Volume": 14578,
      "Value_M_USD": 25.3,
      "Predicted_Volume": 13732.763668230877,
      "Lower_Threshold": 5256.097584183364,
      "Upper_Threshold": 22209.42975227839,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-15",
      "Volume": 35671,
      "Value_M_USD": 69.05,
      "Predicted_Volume": 37096.39303481267,
      "Lower_Threshold": 28619.726950765154,
      "Upper_Threshold": 45573.05911886018,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-16",
      "Volume": 35964,
      "Value_M_USD": 63.95,
      "Predicted_Volume": 35952.81399294132,
      "Lower_Threshold": 27476.14790889381,
      "Upper_Threshold": 44429.48007698884,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-17",
      "Volume": 35694,
      "Value_M_USD": 69.38,
      "Predicted_Volume": 35653.76982015072,
      "Lower_Threshold": 27177.10373610321,
      "Upper_Threshold": 44130.43590419824,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-18",
      "Volume": 37508,
      "Value_M_USD": 64.42,
      "Predicted_Volume": 34291.6612770973,
      "Lower_Threshold": 25814.99519304979,
      "Upper_Threshold": 42768.32736114481,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-19",
      "Volume": 36224,
      "Value_M_USD": 65.81,
      "Predicted_Volume": 33513.604373757626,
      "Lower_Threshold": 25036.938289710113,
      "Upper_Threshold": 41990.270457805134,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-20",
      "Volume": 14759,
      "Value_M_USD": 26.53,
      "Predicted_Volume": 15812.043132756393,
      "Lower_Threshold": 7335.3770487088805,
      "Upper_Threshold": 24288.709216803905,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-21",
      "Volume": 13702,
      "Value_M_USD": 26.26,
      "Predicted_Volume": 13988.709406679107,
      "Lower_Threshold": 5512.0433226315945,
      "Upper_Threshold": 22465.37549072662,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-22",
      "Volume": 36862,
      "Value_M_USD": 70.7,
      "Predicted_Volume": 35704.316610512986,
      "Lower_Threshold": 27227.650526465473,
      "Upper_Threshold": 44180.9826945605,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-23",
      "Volume": 34867,
      "Value_M_USD": 69.66,
      "Predicted_Volume": 35623.88159702704,
      "Lower_Threshold": 27147.215512979525,
      "Upper_Threshold": 44100.547681074546,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-24",
      "Volume": 35384,
      "Value_M_USD": 69.69,
      "Predicted_Volume": 36362.116474664006,
      "Lower_Threshold": 27885.450390616494,
      "Upper_Threshold": 44838.78255871152,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-25",
      "Volume": 34294,
      "Value_M_USD": 65.73,
      "Predicted_Volume": 36557.37218942548,
      "Lower_Threshold": 28080.706105377965,
      "Upper_Threshold": 45034.038273472994,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-26",
      "Volume": 34842,
      "Value_M_USD": 67.88,
      "Predicted_Volume": 34537.9828725522,
      "Lower_Threshold": 26061.31678850469,
      "Upper_Threshold": 43014.64895659972,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-27",
      "Volume": 13864,
      "Value_M_USD": 27.509999999999998,
      "Predicted_Volume": 16139.466588027826,
      "Lower_Threshold": 7662.800503980314,
      "Upper_Threshold": 24616.13267207534,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-28",
      "Volume": 14438,
      "Value_M_USD": 26.95,
      "Predicted_Volume": 13475.348675560523,
      "Lower_Threshold": 4998.68259151301,
      "Upper_Threshold": 21952.014759608035,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-29",
      "Volume": 36269,
      "Value_M_USD": 66.53999999999999,
      "Predicted_Volume": 36811.54033204542,
      "Lower_Threshold": 28334.87424799791,
      "Upper_Threshold": 45288.20641609293,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-04-30",
      "Volume": 36692,
      "Value_M_USD": 64.79,
      "Predicted_Volume": 35048.05266926679,
      "Lower_Threshold": 26571.38658521928,
      "Upper_Threshold": 43524.7187533143,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-01",
      "Volume": 33520,
      "Value_M_USD": 68.25,
      "Predicted_Volume": 36266.68089369089,
      "Lower_Threshold": 27790.01480964338,
      "Upper_Threshold": 44743.3469777384,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-02",
      "Volume": 36009,
      "Value_M_USD": 65.76,
      "Predicted_Volume": 34277.975051076464,
      "Lower_Threshold": 25801.308967028952,
      "Upper_Threshold": 42754.64113512398,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-03",
      "Volume": 35633,
      "Value_M_USD": 66.51,
      "Predicted_Volume": 33443.88837121687,
      "Lower_Threshold": 24967.222287169356,
      "Upper_Threshold": 41920.554455264384,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-04",
      "Volume": 14533,
      "Value_M_USD": 26.07,
      "Predicted_Volume": 15639.849290304108,
      "Lower_Threshold": 7163.183206256595,
      "Upper_Threshold": 24116.51537435162,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-05",
      "Volume": 14731,
      "Value_M_USD": 24.61,
      "Predicted_Volume": 14043.84054006777,
      "Lower_Threshold": 5567.174456020257,
      "Upper_Threshold": 22520.50662411528,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-06",
      "Volume": 35162,
      "Value_M_USD": 67.07000000000001,
      "Predicted_Volume": 36324.259481184425,
      "Lower_Threshold": 27847.593397136912,
      "Upper_Threshold": 44800.92556523194,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-07",
      "Volume": 37068,
      "Value_M_USD": 63.690000000000005,
      "Predicted_Volume": 36436.03799105248,
      "Lower_Threshold": 27959.371907004966,
      "Upper_Threshold": 44912.70407509999,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-08",
      "Volume": 34925,
      "Value_M_USD": 69.28999999999999,
      "Predicted_Volume": 34691.12124600066,
      "Lower_Threshold": 26214.455161953145,
      "Upper_Threshold": 43167.78733004817,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-09",
      "Volume": 32732,
      "Value_M_USD": 69.42999999999999,
      "Predicted_Volume": 35613.45273802895,
      "Lower_Threshold": 27136.78665398144,
      "Upper_Threshold": 44090.11882207646,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-10",
      "Volume": 35713,
      "Value_M_USD": 63.769999999999996,
      "Predicted_Volume": 34058.06102042075,
      "Lower_Threshold": 25581.394936373235,
      "Upper_Threshold": 42534.72710446826,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-11",
      "Volume": 14411,
      "Value_M_USD": 26.400000000000002,
      "Predicted_Volume": 15895.413679313926,
      "Lower_Threshold": 7418.747595266414,
      "Upper_Threshold": 24372.07976336144,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-12",
      "Volume": 16404,
      "Value_M_USD": 42.35,
      "Predicted_Volume": 14371.803113726075,
      "Lower_Threshold": 5895.137029678563,
      "Upper_Threshold": 22848.469197773586,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-13",
      "Volume": 36809,
      "Value_M_USD": 66.62,
      "Predicted_Volume": 35448.73494287657,
      "Lower_Threshold": 26972.068858829054,
      "Upper_Threshold": 43925.40102692408,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-14",
      "Volume": 34747,
      "Value_M_USD": 65.72,
      "Predicted_Volume": 36810.703695267264,
      "Lower_Threshold": 28334.037611219752,
      "Upper_Threshold": 45287.36977931477,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-15",
      "Volume": 33335,
      "Value_M_USD": 63.629999999999995,
      "Predicted_Volume": 35828.7416518394,
      "Lower_Threshold": 27352.07556779189,
      "Upper_Threshold": 44305.40773588691,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-16",
      "Volume": 35300,
      "Value_M_USD": 65.02,
      "Predicted_Volume": 32778.33184151381,
      "Lower_Threshold": 24301.6657574663,
      "Upper_Threshold": 41254.99792556133,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-17",
      "Volume": 35931,
      "Value_M_USD": 68.13,
      "Predicted_Volume": 33910.65440430409,
      "Lower_Threshold": 25433.98832025658,
      "Upper_Threshold": 42387.3204883516,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-18",
      "Volume": 14105,
      "Value_M_USD": 26.939999999999998,
      "Predicted_Volume": 15862.320733168239,
      "Lower_Threshold": 7385.654649120726,
      "Upper_Threshold": 24338.98681721575,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-19",
      "Volume": 14387,
      "Value_M_USD": 26.8,
      "Predicted_Volume": 15568.080821171257,
      "Lower_Threshold": 7091.414737123745,
      "Upper_Threshold": 24044.74690521877,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-20",
      "Volume": 37731,
      "Value_M_USD": 69.34,
      "Predicted_Volume": 36866.70970666846,
      "Lower_Threshold": 28390.043622620946,
      "Upper_Threshold": 45343.375790715974,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-21",
      "Volume": 33093,
      "Value_M_USD": 71.6,
      "Predicted_Volume": 35029.634388365004,
      "Lower_Threshold": 26552.968304317492,
      "Upper_Threshold": 43506.30047241252,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-22",
      "Volume": 35430,
      "Value_M_USD": 65.48,
      "Predicted_Volume": 34779.99848829893,
      "Lower_Threshold": 26303.332404251418,
      "Upper_Threshold": 43256.664572346446,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-23",
      "Volume": 36192,
      "Value_M_USD": 68.17999999999999,
      "Predicted_Volume": 34852.09735032694,
      "Lower_Threshold": 26375.43126627943,
      "Upper_Threshold": 43328.76343437446,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-24",
      "Volume": 35364,
      "Value_M_USD": 64.99,
      "Predicted_Volume": 34458.55029393714,
      "Lower_Threshold": 25981.88420988963,
      "Upper_Threshold": 42935.21637798466,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-25",
      "Volume": 14366,
      "Value_M_USD": 27.5,
      "Predicted_Volume": 15851.017863222156,
      "Lower_Threshold": 7374.3517791746435,
      "Upper_Threshold": 24327.683947269667,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-26",
      "Volume": 14094,
      "Value_M_USD": 27.150000000000002,
      "Predicted_Volume": 14024.17191979754,
      "Lower_Threshold": 5547.5058357500275,
      "Upper_Threshold": 22500.838003845052,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-27",
      "Volume": 36096,
      "Value_M_USD": 49.56,
      "Predicted_Volume": 37569.71884468952,
      "Lower_Threshold": 29093.05276064201,
      "Upper_Threshold": 46046.38492873704,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-28",
      "Volume": 34322,
      "Value_M_USD": 64.57000000000001,
      "Predicted_Volume": 33649.58169908193,
      "Lower_Threshold": 25172.915615034417,
      "Upper_Threshold": 42126.24778312944,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-29",
      "Volume": 36014,
      "Value_M_USD": 64.4,
      "Predicted_Volume": 36290.96849354352,
      "Lower_Threshold": 27814.30240949601,
      "Upper_Threshold": 44767.63457759103,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-30",
      "Volume": 34400,
      "Value_M_USD": 65.10000000000001,
      "Predicted_Volume": 35678.136867138666,
      "Lower_Threshold": 27201.470783091154,
      "Upper_Threshold": 44154.80295118618,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-05-31",
      "Volume": 32678,
      "Value_M_USD": 65.07,
      "Predicted_Volume": 34068.71791189532,
      "Lower_Threshold": 25592.05182784781,
      "Upper_Threshold": 42545.38399594283,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-01",
      "Volume": 13535,
      "Value_M_USD": 26.23,
      "Predicted_Volume": 15947.404666792627,
      "Lower_Threshold": 7470.738582745114,
      "Upper_Threshold": 24424.07075084014,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-02",
      "Volume": 14605,
      "Value_M_USD": 28.970000000000002,
      "Predicted_Volume": 13777.548207865337,
      "Lower_Threshold": 5300.882123817824,
      "Upper_Threshold": 22254.21429191285,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-03",
      "Volume": 33489,
      "Value_M_USD": 62.79,
      "Predicted_Volume": 36388.25512182356,
      "Lower_Threshold": 27911.589037776048,
      "Upper_Threshold": 44864.92120587107,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-04",
      "Volume": 36432,
      "Value_M_USD": 66.38,
      "Predicted_Volume": 34816.077870642366,
      "Lower_Threshold": 26339.411786594854,
      "Upper_Threshold": 43292.74395468988,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-05",
      "Volume": 35613,
      "Value_M_USD": 67.64999999999999,
      "Predicted_Volume": 36827.3260321758,
      "Lower_Threshold": 28350.659948128286,
      "Upper_Threshold": 45303.99211622331,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-06",
      "Volume": 35124,
      "Value_M_USD": 65.17,
      "Predicted_Volume": 34666.4540167149,
      "Lower_Threshold": 26189.78793266739,
      "Upper_Threshold": 43143.12010076242,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-07",
      "Volume": 36073,
      "Value_M_USD": 68.45,
      "Predicted_Volume": 32046.884761484183,
      "Lower_Threshold": 23570.21867743667,
      "Upper_Threshold": 40523.550845531696,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-08",
      "Volume": 14963,
      "Value_M_USD": 27.639999999999997,
      "Predicted_Volume": 15396.365360228048,
      "Lower_Threshold": 6919.699276180536,
      "Upper_Threshold": 23873.031444275563,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-09",
      "Volume": 14374,
      "Value_M_USD": 28.220000000000002,
      "Predicted_Volume": 14242.744044560699,
      "Lower_Threshold": 5766.077960513187,
      "Upper_Threshold": 22719.41012860821,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-10",
      "Volume": 34525,
      "Value_M_USD": 71.23,
      "Predicted_Volume": 34166.553352306415,
      "Lower_Threshold": 25689.887268258903,
      "Upper_Threshold": 42643.21943635393,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-11",
      "Volume": 35945,
      "Value_M_USD": 67.16,
      "Predicted_Volume": 36130.80519586738,
      "Lower_Threshold": 27654.13911181987,
      "Upper_Threshold": 44607.4712799149,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-12",
      "Volume": 37175,
      "Value_M_USD": 68.0,
      "Predicted_Volume": 36264.32688124078,
      "Lower_Threshold": 27787.660797193264,
      "Upper_Threshold": 44740.992965288286,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-13",
      "Volume": 32986,
      "Value_M_USD": 62.050000000000004,
      "Predicted_Volume": 34881.86431814086,
      "Lower_Threshold": 26405.19823409335,
      "Upper_Threshold": 43358.53040218838,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-14",
      "Volume": 36189,
      "Value_M_USD": 66.85000000000001,
      "Predicted_Volume": 34574.74011595275,
      "Lower_Threshold": 26098.07403190524,
      "Upper_Threshold": 43051.40620000026,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-15",
      "Volume": 14963,
      "Value_M_USD": 25.79,
      "Predicted_Volume": 16231.016870213458,
      "Lower_Threshold": 7754.3507861659455,
      "Upper_Threshold": 24707.68295426097,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-16",
      "Volume": 15008,
      "Value_M_USD": 25.91,
      "Predicted_Volume": 14085.295981544372,
      "Lower_Threshold": 5608.6298974968595,
      "Upper_Threshold": 22561.962065591884,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-17",
      "Volume": 35749,
      "Value_M_USD": 63.980000000000004,
      "Predicted_Volume": 34960.35681826455,
      "Lower_Threshold": 26483.690734217034,
      "Upper_Threshold": 43437.02290231206,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-18",
      "Volume": 36284,
      "Value_M_USD": 70.68,
      "Predicted_Volume": 35781.536711299974,
      "Lower_Threshold": 27304.87062725246,
      "Upper_Threshold": 44258.20279534749,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-19",
      "Volume": 35387,
      "Value_M_USD": 69.33,
      "Predicted_Volume": 37551.87446977088,
      "Lower_Threshold": 29075.20838572337,
      "Upper_Threshold": 46028.5405538184,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-20",
      "Volume": 36419,
      "Value_M_USD": 70.16,
      "Predicted_Volume": 33160.74077393065,
      "Lower_Threshold": 24684.07468988314,
      "Upper_Threshold": 41637.40685797816,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-21",
      "Volume": 35381,
      "Value_M_USD": 67.53,
      "Predicted_Volume": 34452.75536013226,
      "Lower_Threshold": 25976.089276084746,
      "Upper_Threshold": 42929.42144417977,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-22",
      "Volume": 13901,
      "Value_M_USD": 24.970000000000002,
      "Predicted_Volume": 16353.470111409075,
      "Lower_Threshold": 7876.8040273615625,
      "Upper_Threshold": 24830.136195456587,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-23",
      "Volume": 14465,
      "Value_M_USD": 25.419999999999998,
      "Predicted_Volume": 14430.467639593013,
      "Lower_Threshold": 5953.8015555455,
      "Upper_Threshold": 22907.133723640523,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-24",
      "Volume": 34664,
      "Value_M_USD": 63.36,
      "Predicted_Volume": 35899.412733728015,
      "Lower_Threshold": 27422.746649680503,
      "Upper_Threshold": 44376.07881777553,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-25",
      "Volume": 38069,
      "Value_M_USD": 70.47999999999999,
      "Predicted_Volume": 36134.17567510831,
      "Lower_Threshold": 27657.509591060796,
      "Upper_Threshold": 44610.841759155825,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-26",
      "Volume": 36535,
      "Value_M_USD": 66.97,
      "Predicted_Volume": 36210.184468061394,
      "Lower_Threshold": 27733.51838401388,
      "Upper_Threshold": 44686.85055210891,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-27",
      "Volume": 35244,
      "Value_M_USD": 64.94,
      "Predicted_Volume": 36125.42040427725,
      "Lower_Threshold": 27648.754320229735,
      "Upper_Threshold": 44602.086488324756,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-28",
      "Volume": 35467,
      "Value_M_USD": 64.41,
      "Predicted_Volume": 34041.02941615025,
      "Lower_Threshold": 25564.36333210274,
      "Upper_Threshold": 42517.69550019776,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-29",
      "Volume": 14376,
      "Value_M_USD": 26.09,
      "Predicted_Volume": 15542.88195006292,
      "Lower_Threshold": 7066.215866015407,
      "Upper_Threshold": 24019.548034110434,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-06-30",
      "Volume": 15206,
      "Value_M_USD": 29.84,
      "Predicted_Volume": 14012.774505223286,
      "Lower_Threshold": 5536.108421175773,
      "Upper_Threshold": 22489.4405892708,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-01",
      "Volume": 37031,
      "Value_M_USD": 59.809999999999995,
      "Predicted_Volume": 34947.08383440778,
      "Lower_Threshold": 26470.417750360266,
      "Upper_Threshold": 43423.74991845529,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-02",
      "Volume": 36977,
      "Value_M_USD": 65.69,
      "Predicted_Volume": 37441.432460589866,
      "Lower_Threshold": 28964.766376542353,
      "Upper_Threshold": 45918.09854463738,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-03",
      "Volume": 35574,
      "Value_M_USD": 69.22,
      "Predicted_Volume": 37109.34927427589,
      "Lower_Threshold": 28632.683190228377,
      "Upper_Threshold": 45586.015358323406,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-04",
      "Volume": 32772,
      "Value_M_USD": 15.290000000000001,
      "Predicted_Volume": 34943.57083960858,
      "Lower_Threshold": 26466.90475556107,
      "Upper_Threshold": 43420.23692365609,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-05",
      "Volume": 35732,
      "Value_M_USD": 69.09,
      "Predicted_Volume": 33879.30545721495,
      "Lower_Threshold": 25402.639373167436,
      "Upper_Threshold": 42355.971541262465,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-06",
      "Volume": 13936,
      "Value_M_USD": 29.12,
      "Predicted_Volume": 15660.62082730724,
      "Lower_Threshold": 7183.954743259728,
      "Upper_Threshold": 24137.286911354753,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-07",
      "Volume": 14416,
      "Value_M_USD": 29.5,
      "Predicted_Volume": 14655.85489015483,
      "Lower_Threshold": 6179.188806107317,
      "Upper_Threshold": 23132.520974202343,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-08",
      "Volume": 34139,
      "Value_M_USD": 66.63000000000001,
      "Predicted_Volume": 36987.180059182196,
      "Lower_Threshold": 28510.513975134683,
      "Upper_Threshold": 45463.846143229704,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-09",
      "Volume": 36535,
      "Value_M_USD": 64.42,
      "Predicted_Volume": 36782.819518331984,
      "Lower_Threshold": 28306.15343428447,
      "Upper_Threshold": 45259.4856023795,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-10",
      "Volume": 37837,
      "Value_M_USD": 71.61,
      "Predicted_Volume": 36433.16837669805,
      "Lower_Threshold": 27956.502292650537,
      "Upper_Threshold": 44909.834460745566,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-11",
      "Volume": 36431,
      "Value_M_USD": 67.11,
      "Predicted_Volume": 33260.80545781299,
      "Lower_Threshold": 24784.139373765476,
      "Upper_Threshold": 41737.471541860505,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-12",
      "Volume": 36821,
      "Value_M_USD": 67.61,
      "Predicted_Volume": 34528.8390517881,
      "Lower_Threshold": 26052.172967740586,
      "Upper_Threshold": 43005.505135835614,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-13",
      "Volume": 14332,
      "Value_M_USD": 25.43,
      "Predicted_Volume": 15734.246006991445,
      "Lower_Threshold": 7257.579922943933,
      "Upper_Threshold": 24210.912091038957,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-14",
      "Volume": 14334,
      "Value_M_USD": 23.68,
      "Predicted_Volume": 14103.361861530731,
      "Lower_Threshold": 5626.695777483219,
      "Upper_Threshold": 22580.027945578244,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-15",
      "Volume": 36450,
      "Value_M_USD": 63.56,
      "Predicted_Volume": 34589.86503379482,
      "Lower_Threshold": 26113.198949747308,
      "Upper_Threshold": 43066.53111784233,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-16",
      "Volume": 35434,
      "Value_M_USD": 64.97,
      "Predicted_Volume": 36208.00953767539,
      "Lower_Threshold": 27731.343453627876,
      "Upper_Threshold": 44684.6756217229,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-17",
      "Volume": 35177,
      "Value_M_USD": 67.99000000000001,
      "Predicted_Volume": 38154.435205608446,
      "Lower_Threshold": 29677.769121560934,
      "Upper_Threshold": 46631.101289655955,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-18",
      "Volume": 35854,
      "Value_M_USD": 68.55,
      "Predicted_Volume": 35913.580722136976,
      "Lower_Threshold": 27436.914638089464,
      "Upper_Threshold": 44390.246806184485,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-19",
      "Volume": 34909,
      "Value_M_USD": 69.84,
      "Predicted_Volume": 35150.10012245818,
      "Lower_Threshold": 26673.434038410665,
      "Upper_Threshold": 43626.766206505694,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-20",
      "Volume": 14789,
      "Value_M_USD": 25.82,
      "Predicted_Volume": 16048.132502265857,
      "Lower_Threshold": 7571.466418218344,
      "Upper_Threshold": 24524.79858631337,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-21",
      "Volume": 14791,
      "Value_M_USD": 28.45,
      "Predicted_Volume": 14001.34755710997,
      "Lower_Threshold": 5524.681473062457,
      "Upper_Threshold": 22478.013641157482,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-22",
      "Volume": 32097,
      "Value_M_USD": 64.58,
      "Predicted_Volume": 36573.71404695338,
      "Lower_Threshold": 28097.047962905865,
      "Upper_Threshold": 45050.380131000886,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-23",
      "Volume": 34333,
      "Value_M_USD": 66.96,
      "Predicted_Volume": 35520.2610002943,
      "Lower_Threshold": 27043.594916246784,
      "Upper_Threshold": 43996.927084341805,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-24",
      "Volume": 34720,
      "Value_M_USD": 65.39,
      "Predicted_Volume": 35906.324151458044,
      "Lower_Threshold": 27429.65806741053,
      "Upper_Threshold": 44382.99023550555,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-25",
      "Volume": 35629,
      "Value_M_USD": 71.6,
      "Predicted_Volume": 35573.02574515743,
      "Lower_Threshold": 27096.359661109916,
      "Upper_Threshold": 44049.69182920494,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-26",
      "Volume": 37224,
      "Value_M_USD": 65.74,
      "Predicted_Volume": 33782.39173235571,
      "Lower_Threshold": 25305.7256483082,
      "Upper_Threshold": 42259.05781640322,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-27",
      "Volume": 14808,
      "Value_M_USD": 27.55,
      "Predicted_Volume": 16557.044663128534,
      "Lower_Threshold": 8080.378579081022,
      "Upper_Threshold": 25033.710747176046,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-28",
      "Volume": 13518,
      "Value_M_USD": 29.65,
      "Predicted_Volume": 14691.390458941327,
      "Lower_Threshold": 6214.7243748938145,
      "Upper_Threshold": 23168.056542988837,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-29",
      "Volume": 35111,
      "Value_M_USD": 61.800000000000004,
      "Predicted_Volume": 33224.7818821199,
      "Lower_Threshold": 24748.11579807239,
      "Upper_Threshold": 41701.44796616741,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-30",
      "Volume": 34946,
      "Value_M_USD": 74.07000000000001,
      "Predicted_Volume": 34536.78177659456,
      "Lower_Threshold": 26060.115692547046,
      "Upper_Threshold": 43013.447860642074,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-07-31",
      "Volume": 37204,
      "Value_M_USD": 69.78,
      "Predicted_Volume": 35676.06909447198,
      "Lower_Threshold": 27199.40301042447,
      "Upper_Threshold": 44152.73517851949,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-01",
      "Volume": 36747,
      "Value_M_USD": 63.31,
      "Predicted_Volume": 35264.38236878556,
      "Lower_Threshold": 26787.71628473805,
      "Upper_Threshold": 43741.04845283307,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-02",
      "Volume": 36410,
      "Value_M_USD": 63.28,
      "Predicted_Volume": 35582.08963116159,
      "Lower_Threshold": 27105.423547114075,
      "Upper_Threshold": 44058.7557152091,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-03",
      "Volume": 14935,
      "Value_M_USD": 26.48,
      "Predicted_Volume": 16417.420763923343,
      "Lower_Threshold": 7940.75467987583,
      "Upper_Threshold": 24894.086847970855,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-04",
      "Volume": 14182,
      "Value_M_USD": 28.43,
      "Predicted_Volume": 13364.874475130997,
      "Lower_Threshold": 4888.2083910834845,
      "Upper_Threshold": 21841.54055917851,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-05",
      "Volume": 36171,
      "Value_M_USD": 63.57,
      "Predicted_Volume": 35341.28074631913,
      "Lower_Threshold": 26864.614662271615,
      "Upper_Threshold": 43817.946830366636,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-06",
      "Volume": 35749,
      "Value_M_USD": 65.08,
      "Predicted_Volume": 34876.18853674459,
      "Lower_Threshold": 26399.522452697074,
      "Upper_Threshold": 43352.8546207921,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-07",
      "Volume": 36896,
      "Value_M_USD": 68.37,
      "Predicted_Volume": 37517.4231643328,
      "Lower_Threshold": 29040.75708028529,
      "Upper_Threshold": 45994.08924838032,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-08",
      "Volume": 36905,
      "Value_M_USD": 59.21,
      "Predicted_Volume": 36066.03240307724,
      "Lower_Threshold": 27589.366319029727,
      "Upper_Threshold": 44542.698487124755,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-09",
      "Volume": 39252,
      "Value_M_USD": 69.7,
      "Predicted_Volume": 34778.98339988246,
      "Lower_Threshold": 26302.31731583495,
      "Upper_Threshold": 43255.64948392997,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-10",
      "Volume": 14346,
      "Value_M_USD": 25.93,
      "Predicted_Volume": 16390.457212236877,
      "Lower_Threshold": 7913.791128189365,
      "Upper_Threshold": 24867.12329628439,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-11",
      "Volume": 14549,
      "Value_M_USD": 25.73,
      "Predicted_Volume": 13945.547470956404,
      "Lower_Threshold": 5468.881386908892,
      "Upper_Threshold": 22422.213555003917,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-12",
      "Volume": 28276,
      "Value_M_USD": 65.47,
      "Predicted_Volume": 36002.79850459444,
      "Lower_Threshold": 27526.132420546925,
      "Upper_Threshold": 44479.464588641946,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-13",
      "Volume": 37357,
      "Value_M_USD": 59.72,
      "Predicted_Volume": 35520.02288629368,
      "Lower_Threshold": 27043.356802246166,
      "Upper_Threshold": 43996.68897034119,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-14",
      "Volume": 36757,
      "Value_M_USD": 66.33,
      "Predicted_Volume": 36887.11625591973,
      "Lower_Threshold": 28410.45017187222,
      "Upper_Threshold": 45363.78233996725,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-15",
      "Volume": 35412,
      "Value_M_USD": 67.58,
      "Predicted_Volume": 36589.814789345524,
      "Lower_Threshold": 28113.148705298012,
      "Upper_Threshold": 45066.48087339304,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-16",
      "Volume": 37583,
      "Value_M_USD": 65.1,
      "Predicted_Volume": 37234.83625218352,
      "Lower_Threshold": 28758.17016813601,
      "Upper_Threshold": 45711.50233623103,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-17",
      "Volume": 13325,
      "Value_M_USD": 25.64,
      "Predicted_Volume": 16108.696576073637,
      "Lower_Threshold": 7632.030492026124,
      "Upper_Threshold": 24585.36266012115,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-18",
      "Volume": 14724,
      "Value_M_USD": 25.45,
      "Predicted_Volume": 14485.568597533267,
      "Lower_Threshold": 6008.902513485755,
      "Upper_Threshold": 22962.23468158078,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-19",
      "Volume": 37018,
      "Value_M_USD": 69.26,
      "Predicted_Volume": 30115.11124241642,
      "Lower_Threshold": 21638.445158368908,
      "Upper_Threshold": 38591.77732646393,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-20",
      "Volume": 35916,
      "Value_M_USD": 68.52,
      "Predicted_Volume": 36919.68428951219,
      "Lower_Threshold": 28443.018205464676,
      "Upper_Threshold": 45396.350373559704,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-21",
      "Volume": 36455,
      "Value_M_USD": 64.75,
      "Predicted_Volume": 37357.856530136465,
      "Lower_Threshold": 28881.190446088953,
      "Upper_Threshold": 45834.52261418398,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-22",
      "Volume": 33227,
      "Value_M_USD": 66.64,
      "Predicted_Volume": 35097.715740162836,
      "Lower_Threshold": 26621.049656115323,
      "Upper_Threshold": 43574.381824210344,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-23",
      "Volume": 36326,
      "Value_M_USD": 68.34,
      "Predicted_Volume": 35750.6566735004,
      "Lower_Threshold": 27273.99058945289,
      "Upper_Threshold": 44227.32275754791,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-24",
      "Volume": 15133,
      "Value_M_USD": 26.6,
      "Predicted_Volume": 15006.693092343987,
      "Lower_Threshold": 6530.027008296474,
      "Upper_Threshold": 23483.3591763915,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-25",
      "Volume": 14608,
      "Value_M_USD": 28.19,
      "Predicted_Volume": 14270.838383060332,
      "Lower_Threshold": 5794.17229901282,
      "Upper_Threshold": 22747.504467107843,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-26",
      "Volume": 38018,
      "Value_M_USD": 67.93,
      "Predicted_Volume": 36923.21025067849,
      "Lower_Threshold": 28446.544166630974,
      "Upper_Threshold": 45399.876334725996,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-27",
      "Volume": 37624,
      "Value_M_USD": 65.04,
      "Predicted_Volume": 35704.863333495305,
      "Lower_Threshold": 27228.197249447792,
      "Upper_Threshold": 44181.52941754281,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-28",
      "Volume": 37047,
      "Value_M_USD": 67.65,
      "Predicted_Volume": 37071.459165938875,
      "Lower_Threshold": 28594.793081891363,
      "Upper_Threshold": 45548.12524998639,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-29",
      "Volume": 34661,
      "Value_M_USD": 67.68,
      "Predicted_Volume": 33279.95253851789,
      "Lower_Threshold": 24803.28645447038,
      "Upper_Threshold": 41756.61862256541,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-30",
      "Volume": 37056,
      "Value_M_USD": 68.4,
      "Predicted_Volume": 34451.118401398046,
      "Lower_Threshold": 25974.452317350533,
      "Upper_Threshold": 42927.78448544556,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-08-31",
      "Volume": 14196,
      "Value_M_USD": 30.619999999999997,
      "Predicted_Volume": 16147.103573478482,
      "Lower_Threshold": 7670.437489430969,
      "Upper_Threshold": 24623.769657525994,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-01",
      "Volume": 14572,
      "Value_M_USD": 25.38,
      "Predicted_Volume": 13989.058251113787,
      "Lower_Threshold": 5512.392167066275,
      "Upper_Threshold": 22465.7243351613,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-02",
      "Volume": 36140,
      "Value_M_USD": 71.7,
      "Predicted_Volume": 37426.8038489678,
      "Lower_Threshold": 28950.137764920288,
      "Upper_Threshold": 45903.46993301531,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-03",
      "Volume": 34759,
      "Value_M_USD": 68.59,
      "Predicted_Volume": 36974.90880254047,
      "Lower_Threshold": 28498.24271849296,
      "Upper_Threshold": 45451.57488658799,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-04",
      "Volume": 34504,
      "Value_M_USD": 67.65,
      "Predicted_Volume": 37409.34105283534,
      "Lower_Threshold": 28932.67496878783,
      "Upper_Threshold": 45886.00713688285,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-05",
      "Volume": 35133,
      "Value_M_USD": 68.89,
      "Predicted_Volume": 34432.65957572847,
      "Lower_Threshold": 25955.993491680954,
      "Upper_Threshold": 42909.325659775976,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-06",
      "Volume": 35058,
      "Value_M_USD": 65.59,
      "Predicted_Volume": 35234.04281355955,
      "Lower_Threshold": 26757.376729512038,
      "Upper_Threshold": 43710.708897607066,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-07",
      "Volume": 13983,
      "Value_M_USD": 27.259999999999998,
      "Predicted_Volume": 15863.946631100747,
      "Lower_Threshold": 7387.280547053235,
      "Upper_Threshold": 24340.612715148258,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-08",
      "Volume": 13435,
      "Value_M_USD": 27.48,
      "Predicted_Volume": 14225.213964495199,
      "Lower_Threshold": 5748.547880447686,
      "Upper_Threshold": 22701.880048542713,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-09",
      "Volume": 38999,
      "Value_M_USD": 62.21,
      "Predicted_Volume": 36408.750050622606,
      "Lower_Threshold": 27932.083966575094,
      "Upper_Threshold": 44885.416134670115,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-10",
      "Volume": 36954,
      "Value_M_USD": 65.44,
      "Predicted_Volume": 35080.475789940996,
      "Lower_Threshold": 26603.809705893484,
      "Upper_Threshold": 43557.14187398851,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-11",
      "Volume": 36291,
      "Value_M_USD": 15.73,
      "Predicted_Volume": 35910.58029780875,
      "Lower_Threshold": 27433.91421376124,
      "Upper_Threshold": 44387.24638185627,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-12",
      "Volume": 35734,
      "Value_M_USD": 65.93,
      "Predicted_Volume": 35112.27701459366,
      "Lower_Threshold": 26635.610930546147,
      "Upper_Threshold": 43588.943098641175,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-13",
      "Volume": 35157,
      "Value_M_USD": 67.45,
      "Predicted_Volume": 33830.71520104369,
      "Lower_Threshold": 25354.04911699618,
      "Upper_Threshold": 42307.38128509121,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-14",
      "Volume": 16259,
      "Value_M_USD": 26.13,
      "Predicted_Volume": 15691.85213688473,
      "Lower_Threshold": 7215.186052837218,
      "Upper_Threshold": 24168.518220932245,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-15",
      "Volume": 15107,
      "Value_M_USD": 26.22,
      "Predicted_Volume": 13109.296960253345,
      "Lower_Threshold": 4632.6308762058325,
      "Upper_Threshold": 21585.963044300857,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-16",
      "Volume": 34721,
      "Value_M_USD": 70.31,
      "Predicted_Volume": 38404.64608949826,
      "Lower_Threshold": 29927.980005450747,
      "Upper_Threshold": 46881.31217354577,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-17",
      "Volume": 36219,
      "Value_M_USD": 64.99000000000001,
      "Predicted_Volume": 36490.26755250041,
      "Lower_Threshold": 28013.601468452896,
      "Upper_Threshold": 44966.933636547925,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-18",
      "Volume": 36401,
      "Value_M_USD": 71.33,
      "Predicted_Volume": 36711.882165833216,
      "Lower_Threshold": 28235.216081785704,
      "Upper_Threshold": 45188.548249880725,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-19",
      "Volume": 38025,
      "Value_M_USD": 77.08,
      "Predicted_Volume": 35300.583967981984,
      "Lower_Threshold": 26823.91788393447,
      "Upper_Threshold": 43777.2500520295,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-20",
      "Volume": 35196,
      "Value_M_USD": 69.81,
      "Predicted_Volume": 33723.05938190066,
      "Lower_Threshold": 25246.39329785315,
      "Upper_Threshold": 42199.72546594817,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-21",
      "Volume": 15356,
      "Value_M_USD": 26.72,
      "Predicted_Volume": 17444.867316260992,
      "Lower_Threshold": 8968.20123221348,
      "Upper_Threshold": 25921.533400308504,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-22",
      "Volume": 15327,
      "Value_M_USD": 28.869999999999997,
      "Predicted_Volume": 14444.94961756753,
      "Lower_Threshold": 5968.283533520018,
      "Upper_Threshold": 22921.615701615043,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-23",
      "Volume": 36704,
      "Value_M_USD": 67.29,
      "Predicted_Volume": 35052.13511832275,
      "Lower_Threshold": 26575.46903427524,
      "Upper_Threshold": 43528.80120237026,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-24",
      "Volume": 36728,
      "Value_M_USD": 69.9,
      "Predicted_Volume": 35930.257919974756,
      "Lower_Threshold": 27453.591835927244,
      "Upper_Threshold": 44406.924004022265,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-25",
      "Volume": 36722,
      "Value_M_USD": 73.05,
      "Predicted_Volume": 36878.15222279637,
      "Lower_Threshold": 28401.48613874886,
      "Upper_Threshold": 45354.81830684388,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-26",
      "Volume": 34134,
      "Value_M_USD": 68.91,
      "Predicted_Volume": 37068.20952274306,
      "Lower_Threshold": 28591.54343869555,
      "Upper_Threshold": 45544.87560679058,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-27",
      "Volume": 35895,
      "Value_M_USD": 68.72,
      "Predicted_Volume": 33734.17572318984,
      "Lower_Threshold": 25257.509639142325,
      "Upper_Threshold": 42210.841807237346,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-28",
      "Volume": 14892,
      "Value_M_USD": 27.029999999999998,
      "Predicted_Volume": 16475.321754768192,
      "Lower_Threshold": 7998.65567072068,
      "Upper_Threshold": 24951.987838815705,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-29",
      "Volume": 22407,
      "Value_M_USD": 25.990000000000002,
      "Predicted_Volume": 14704.890195349188,
      "Lower_Threshold": 6228.224111301675,
      "Upper_Threshold": 23181.5562793967,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-09-30",
      "Volume": 36565,
      "Value_M_USD": 68.7,
      "Predicted_Volume": 36280.311127206216,
      "Lower_Threshold": 27803.645043158704,
      "Upper_Threshold": 44756.97721125373,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-01",
      "Volume": 33368,
      "Value_M_USD": 67.4,
      "Predicted_Volume": 36421.76205874608,
      "Lower_Threshold": 27945.095974698565,
      "Upper_Threshold": 44898.42814279359,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-02",
      "Volume": 36425,
      "Value_M_USD": 74.13,
      "Predicted_Volume": 36593.39260615737,
      "Lower_Threshold": 28116.72652210986,
      "Upper_Threshold": 45070.05869020488,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-03",
      "Volume": 34245,
      "Value_M_USD": 67.77,
      "Predicted_Volume": 33324.35514732015,
      "Lower_Threshold": 24847.68906327264,
      "Upper_Threshold": 41801.02123136766,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-04",
      "Volume": 38937,
      "Value_M_USD": 70.16,
      "Predicted_Volume": 33903.746742042305,
      "Lower_Threshold": 25427.080657994793,
      "Upper_Threshold": 42380.412826089814,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-05",
      "Volume": 14519,
      "Value_M_USD": 26.46,
      "Predicted_Volume": 15791.220614778866,
      "Lower_Threshold": 7314.554530731353,
      "Upper_Threshold": 24267.886698826376,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-06",
      "Volume": 14734,
      "Value_M_USD": 28.3,
      "Predicted_Volume": 20212.10524364441,
      "Lower_Threshold": 11735.4391595969,
      "Upper_Threshold": 28688.771327691924,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-07",
      "Volume": 34512,
      "Value_M_USD": 70.69,
      "Predicted_Volume": 36754.48610077931,
      "Lower_Threshold": 28277.820016731795,
      "Upper_Threshold": 45231.15218482682,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-08",
      "Volume": 36779,
      "Value_M_USD": 71.16,
      "Predicted_Volume": 33964.78697204658,
      "Lower_Threshold": 25488.12088799907,
      "Upper_Threshold": 42441.45305609409,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-09",
      "Volume": 34853,
      "Value_M_USD": 65.67,
      "Predicted_Volume": 37062.20755496759,
      "Lower_Threshold": 28585.541470920074,
      "Upper_Threshold": 45538.8736390151,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-10",
      "Volume": 35124,
      "Value_M_USD": 74.66,
      "Predicted_Volume": 34397.13033133727,
      "Lower_Threshold": 25920.464247289758,
      "Upper_Threshold": 42873.796415384786,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-11",
      "Volume": 36798,
      "Value_M_USD": 66.0,
      "Predicted_Volume": 36868.69288957467,
      "Lower_Threshold": 28392.026805527155,
      "Upper_Threshold": 45345.35897362218,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-12",
      "Volume": 14627,
      "Value_M_USD": 28.24,
      "Predicted_Volume": 16280.674063869825,
      "Lower_Threshold": 7804.007979822312,
      "Upper_Threshold": 24757.340147917337,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-13",
      "Volume": 13769,
      "Value_M_USD": 25.53,
      "Predicted_Volume": 14594.468809638947,
      "Lower_Threshold": 6117.802725591435,
      "Upper_Threshold": 23071.13489368646,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-14",
      "Volume": 35694,
      "Value_M_USD": 67.97,
      "Predicted_Volume": 35210.331325989646,
      "Lower_Threshold": 26733.665241942133,
      "Upper_Threshold": 43686.99741003716,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-15",
      "Volume": 37711,
      "Value_M_USD": 68.53,
      "Predicted_Volume": 36674.96101743545,
      "Lower_Threshold": 28198.29493338794,
      "Upper_Threshold": 45151.62710148297,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-16",
      "Volume": 36138,
      "Value_M_USD": 70.75,
      "Predicted_Volume": 36045.02677210306,
      "Lower_Threshold": 27568.36068805555,
      "Upper_Threshold": 44521.69285615058,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-17",
      "Volume": 35855,
      "Value_M_USD": 68.73,
      "Predicted_Volume": 35217.75946859077,
      "Lower_Threshold": 26741.093384543256,
      "Upper_Threshold": 43694.42555263828,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-18",
      "Volume": 36630,
      "Value_M_USD": 64.91,
      "Predicted_Volume": 35270.019059165075,
      "Lower_Threshold": 26793.352975117563,
      "Upper_Threshold": 43746.685143212584,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-19",
      "Volume": 14299,
      "Value_M_USD": 28.479999999999997,
      "Predicted_Volume": 16339.298162638812,
      "Lower_Threshold": 7862.632078591299,
      "Upper_Threshold": 24815.964246686322,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-20",
      "Volume": 15062,
      "Value_M_USD": 28.01,
      "Predicted_Volume": 13745.319632542018,
      "Lower_Threshold": 5268.653548494505,
      "Upper_Threshold": 22221.98571658953,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-21",
      "Volume": 38500,
      "Value_M_USD": 75.15,
      "Predicted_Volume": 35918.70717616227,
      "Lower_Threshold": 27442.04109211476,
      "Upper_Threshold": 44395.37326020979,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-22",
      "Volume": 37257,
      "Value_M_USD": 69.52,
      "Predicted_Volume": 37341.97373074596,
      "Lower_Threshold": 28865.307646698446,
      "Upper_Threshold": 45818.63981479347,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-23",
      "Volume": 36325,
      "Value_M_USD": 68.7,
      "Predicted_Volume": 37057.65586885262,
      "Lower_Threshold": 28580.989784805108,
      "Upper_Threshold": 45534.321952900136,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-24",
      "Volume": 37473,
      "Value_M_USD": 69.9,
      "Predicted_Volume": 35565.22390326468,
      "Lower_Threshold": 27088.55781921717,
      "Upper_Threshold": 44041.8899873122,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-25",
      "Volume": 38725,
      "Value_M_USD": 66.91,
      "Predicted_Volume": 34982.182952878036,
      "Lower_Threshold": 26505.516868830524,
      "Upper_Threshold": 43458.849036925545,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-26",
      "Volume": 15113,
      "Value_M_USD": 24.03,
      "Predicted_Volume": 15985.527726741248,
      "Lower_Threshold": 7508.861642693735,
      "Upper_Threshold": 24462.19381078876,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-27",
      "Volume": 14622,
      "Value_M_USD": 22.91,
      "Predicted_Volume": 14573.176111770348,
      "Lower_Threshold": 6096.510027722836,
      "Upper_Threshold": 23049.84219581786,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-28",
      "Volume": 35725,
      "Value_M_USD": 69.67999999999999,
      "Predicted_Volume": 37967.994918044715,
      "Lower_Threshold": 29491.328833997202,
      "Upper_Threshold": 46444.66100209222,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-29",
      "Volume": 37915,
      "Value_M_USD": 67.84,
      "Predicted_Volume": 36774.3819208705,
      "Lower_Threshold": 28297.71583682299,
      "Upper_Threshold": 45251.04800491802,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-30",
      "Volume": 37411,
      "Value_M_USD": 66.0,
      "Predicted_Volume": 36895.53320375297,
      "Lower_Threshold": 28418.86711970546,
      "Upper_Threshold": 45372.19928780048,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-10-31",
      "Volume": 36098,
      "Value_M_USD": 67.02,
      "Predicted_Volume": 36843.82072240126,
      "Lower_Threshold": 28367.154638353746,
      "Upper_Threshold": 45320.48680644877,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-01",
      "Volume": 37048,
      "Value_M_USD": 71.89,
      "Predicted_Volume": 36684.869006424255,
      "Lower_Threshold": 28208.202922376742,
      "Upper_Threshold": 45161.53509047176,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-02",
      "Volume": 14493,
      "Value_M_USD": 27.39,
      "Predicted_Volume": 16563.150682056963,
      "Lower_Threshold": 8086.484598009451,
      "Upper_Threshold": 25039.816766104475,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-03",
      "Volume": 13805,
      "Value_M_USD": 27.5,
      "Predicted_Volume": 14300.502156712724,
      "Lower_Threshold": 5823.836072665212,
      "Upper_Threshold": 22777.168240760235,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-04",
      "Volume": 37088,
      "Value_M_USD": 69.61,
      "Predicted_Volume": 35943.58293387092,
      "Lower_Threshold": 27466.91684982341,
      "Upper_Threshold": 44420.24901791844,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-05",
      "Volume": 37418,
      "Value_M_USD": 58.16,
      "Predicted_Volume": 37506.378402511284,
      "Lower_Threshold": 29029.71231846377,
      "Upper_Threshold": 45983.04448655879,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-06",
      "Volume": 38036,
      "Value_M_USD": 61.77,
      "Predicted_Volume": 38128.60401365992,
      "Lower_Threshold": 29651.937929612406,
      "Upper_Threshold": 46605.27009770743,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-07",
      "Volume": 36575,
      "Value_M_USD": 67.72,
      "Predicted_Volume": 35995.43621127665,
      "Lower_Threshold": 27518.770127229134,
      "Upper_Threshold": 44472.10229532416,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-08",
      "Volume": 38824,
      "Value_M_USD": 52.55,
      "Predicted_Volume": 35622.07594214558,
      "Lower_Threshold": 27145.409858098068,
      "Upper_Threshold": 44098.7420261931,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-09",
      "Volume": 15239,
      "Value_M_USD": 27.57,
      "Predicted_Volume": 16262.65610451819,
      "Lower_Threshold": 7785.990020470677,
      "Upper_Threshold": 24739.322188565704,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-10",
      "Volume": 14677,
      "Value_M_USD": 28.23,
      "Predicted_Volume": 13782.633224307654,
      "Lower_Threshold": 5305.967140260142,
      "Upper_Threshold": 22259.299308355166,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-11",
      "Volume": 35204,
      "Value_M_USD": 70.24,
      "Predicted_Volume": 36911.29396298084,
      "Lower_Threshold": 28434.627878933326,
      "Upper_Threshold": 45387.96004702835,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-12",
      "Volume": 34076,
      "Value_M_USD": 72.7,
      "Predicted_Volume": 36922.21690790009,
      "Lower_Threshold": 28445.550823852576,
      "Upper_Threshold": 45398.8829919476,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-13",
      "Volume": 37876,
      "Value_M_USD": 66.9,
      "Predicted_Volume": 38264.705745170046,
      "Lower_Threshold": 29788.039661122533,
      "Upper_Threshold": 46741.37182921756,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-14",
      "Volume": 36969,
      "Value_M_USD": 73.11,
      "Predicted_Volume": 36039.522127345735,
      "Lower_Threshold": 27562.856043298223,
      "Upper_Threshold": 44516.18821139325,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-15",
      "Volume": 37628,
      "Value_M_USD": 62.63,
      "Predicted_Volume": 37027.9026196574,
      "Lower_Threshold": 28551.236535609885,
      "Upper_Threshold": 45504.56870370491,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-16",
      "Volume": 14788,
      "Value_M_USD": 26.12,
      "Predicted_Volume": 16932.63831846299,
      "Lower_Threshold": 8455.972234415476,
      "Upper_Threshold": 25409.3044025105,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-17",
      "Volume": 15682,
      "Value_M_USD": 27.18,
      "Predicted_Volume": 14558.032851049573,
      "Lower_Threshold": 6081.36676700206,
      "Upper_Threshold": 23034.698935097083,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-18",
      "Volume": 36730,
      "Value_M_USD": 70.22,
      "Predicted_Volume": 35589.22158589129,
      "Lower_Threshold": 27112.555501843777,
      "Upper_Threshold": 44065.887669938806,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-19",
      "Volume": 35098,
      "Value_M_USD": 78.45,
      "Predicted_Volume": 34444.50310890432,
      "Lower_Threshold": 25967.837024856806,
      "Upper_Threshold": 42921.16919295183,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-20",
      "Volume": 35648,
      "Value_M_USD": 69.34,
      "Predicted_Volume": 38188.58153523472,
      "Lower_Threshold": 29711.915451187208,
      "Upper_Threshold": 46665.247619282236,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-21",
      "Volume": 40128,
      "Value_M_USD": 69.15,
      "Predicted_Volume": 36313.13054844305,
      "Lower_Threshold": 27836.464464395536,
      "Upper_Threshold": 44789.79663249056,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-22",
      "Volume": 36363,
      "Value_M_USD": 66.15,
      "Predicted_Volume": 35859.74608711156,
      "Lower_Threshold": 27383.08000306405,
      "Upper_Threshold": 44336.41217115907,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-23",
      "Volume": 14679,
      "Value_M_USD": 27.17,
      "Predicted_Volume": 16681.824003670372,
      "Lower_Threshold": 8205.15791962286,
      "Upper_Threshold": 25158.490087717884,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-24",
      "Volume": 15314,
      "Value_M_USD": 26.150000000000002,
      "Predicted_Volume": 15090.779710261762,
      "Lower_Threshold": 6614.11362621425,
      "Upper_Threshold": 23567.445794309275,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-25",
      "Volume": 35609,
      "Value_M_USD": 66.34,
      "Predicted_Volume": 36768.40065295296,
      "Lower_Threshold": 28291.734568905445,
      "Upper_Threshold": 45245.06673700047,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-26",
      "Volume": 36343,
      "Value_M_USD": 68.95,
      "Predicted_Volume": 35347.88337149651,
      "Lower_Threshold": 26871.217287448995,
      "Upper_Threshold": 43824.549455544024,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-27",
      "Volume": 36240,
      "Value_M_USD": 71.44,
      "Predicted_Volume": 36496.79360162783,
      "Lower_Threshold": 28020.12751758032,
      "Upper_Threshold": 44973.45968567535,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-28",
      "Volume": 35284,
      "Value_M_USD": 71.53,
      "Predicted_Volume": 39033.40146453655,
      "Lower_Threshold": 30556.73538048904,
      "Upper_Threshold": 47510.06754858406,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-29",
      "Volume": 37578,
      "Value_M_USD": 67.36,
      "Predicted_Volume": 35015.59237092441,
      "Lower_Threshold": 26538.926286876896,
      "Upper_Threshold": 43492.25845497192,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-11-30",
      "Volume": 14324,
      "Value_M_USD": 31.24,
      "Predicted_Volume": 16426.65966023384,
      "Lower_Threshold": 7949.993576186327,
      "Upper_Threshold": 24903.325744281352,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-01",
      "Volume": 14605,
      "Value_M_USD": 29.76,
      "Predicted_Volume": 15119.867241318134,
      "Lower_Threshold": 6643.2011572706215,
      "Upper_Threshold": 23596.533325365646,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-02",
      "Volume": 39742,
      "Value_M_USD": 67.89999999999999,
      "Predicted_Volume": 36070.30153993227,
      "Lower_Threshold": 27593.635455884756,
      "Upper_Threshold": 44546.967623979785,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-03",
      "Volume": 36717,
      "Value_M_USD": 64.96,
      "Predicted_Volume": 36442.14457561359,
      "Lower_Threshold": 27965.478491566075,
      "Upper_Threshold": 44918.8106596611,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-04",
      "Volume": 36935,
      "Value_M_USD": 73.5,
      "Predicted_Volume": 37397.30316138013,
      "Lower_Threshold": 28920.637077332616,
      "Upper_Threshold": 45873.96924542764,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-05",
      "Volume": 35886,
      "Value_M_USD": 63.459999999999994,
      "Predicted_Volume": 35228.655880406324,
      "Lower_Threshold": 26751.989796358812,
      "Upper_Threshold": 43705.32196445383,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-06",
      "Volume": 35608,
      "Value_M_USD": 70.03999999999999,
      "Predicted_Volume": 35918.86293787194,
      "Lower_Threshold": 27442.19685382443,
      "Upper_Threshold": 44395.52902191946,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-07",
      "Volume": 15484,
      "Value_M_USD": 28.67,
      "Predicted_Volume": 16078.178575091355,
      "Lower_Threshold": 7601.512491043843,
      "Upper_Threshold": 24554.844659138867,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-08",
      "Volume": 15290,
      "Value_M_USD": 28.47,
      "Predicted_Volume": 14246.549258870487,
      "Lower_Threshold": 5769.883174822975,
      "Upper_Threshold": 22723.215342918,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-09",
      "Volume": 34501,
      "Value_M_USD": 66.01,
      "Predicted_Volume": 39218.08481407915,
      "Lower_Threshold": 30741.418730031637,
      "Upper_Threshold": 47694.75089812666,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-10",
      "Volume": 37567,
      "Value_M_USD": 70.285,
      "Predicted_Volume": 36632.10350632891,
      "Lower_Threshold": 28155.437422281397,
      "Upper_Threshold": 45108.769590376425,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-11",
      "Volume": 34473,
      "Value_M_USD": 66.99,
      "Predicted_Volume": 37532.69421762063,
      "Lower_Threshold": 29056.028133573116,
      "Upper_Threshold": 46009.360301668145,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-12",
      "Volume": 34578,
      "Value_M_USD": 62.86,
      "Predicted_Volume": 35834.57664121877,
      "Lower_Threshold": 27357.91055717126,
      "Upper_Threshold": 44311.24272526629,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-13",
      "Volume": 34940,
      "Value_M_USD": 63.41,
      "Predicted_Volume": 34291.45218831876,
      "Lower_Threshold": 25814.78610427125,
      "Upper_Threshold": 42768.11827236628,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-14",
      "Volume": 15217,
      "Value_M_USD": 24.56,
      "Predicted_Volume": 17045.39595582598,
      "Lower_Threshold": 8568.729871778469,
      "Upper_Threshold": 25522.062039873494,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-15",
      "Volume": 14890,
      "Value_M_USD": 24.939999999999998,
      "Predicted_Volume": 15047.264585191591,
      "Lower_Threshold": 6570.598501144079,
      "Upper_Threshold": 23523.930669239104,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-16",
      "Volume": 35754,
      "Value_M_USD": 70.06,
      "Predicted_Volume": 35388.520068522084,
      "Lower_Threshold": 26911.853984474572,
      "Upper_Threshold": 43865.1861525696,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-17",
      "Volume": 36211,
      "Value_M_USD": 61.88,
      "Predicted_Volume": 37507.34291935367,
      "Lower_Threshold": 29030.67683530616,
      "Upper_Threshold": 45984.00900340118,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-18",
      "Volume": 36423,
      "Value_M_USD": 66.60000000000001,
      "Predicted_Volume": 35875.89486634243,
      "Lower_Threshold": 27399.22878229492,
      "Upper_Threshold": 44352.56095038995,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-19",
      "Volume": 35857,
      "Value_M_USD": 74.9,
      "Predicted_Volume": 34828.05895102727,
      "Lower_Threshold": 26351.392866979757,
      "Upper_Threshold": 43304.72503507478,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-20",
      "Volume": 28382,
      "Value_M_USD": 67.13,
      "Predicted_Volume": 33954.953389672235,
      "Lower_Threshold": 25478.287305624723,
      "Upper_Threshold": 42431.61947371975,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-21",
      "Volume": 14687,
      "Value_M_USD": 28.53,
      "Predicted_Volume": 16953.728851710053,
      "Lower_Threshold": 8477.06276766254,
      "Upper_Threshold": 25430.394935757566,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-22",
      "Volume": 14201,
      "Value_M_USD": 29.15,
      "Predicted_Volume": 14407.04273311343,
      "Lower_Threshold": 5930.376649065918,
      "Upper_Threshold": 22883.708817160943,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-23",
      "Volume": 29083,
      "Value_M_USD": 67.36,
      "Predicted_Volume": 36653.890234070706,
      "Lower_Threshold": 28177.224150023194,
      "Upper_Threshold": 45130.55631811822,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-24",
      "Volume": 36801,
      "Value_M_USD": 67.58,
      "Predicted_Volume": 36759.26490155738,
      "Lower_Threshold": 28282.598817509865,
      "Upper_Threshold": 45235.93098560489,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-25",
      "Volume": 35479,
      "Value_M_USD": 71.09,
      "Predicted_Volume": 37461.32055544089,
      "Lower_Threshold": 28984.65447139338,
      "Upper_Threshold": 45937.9866394884,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-26",
      "Volume": 36635,
      "Value_M_USD": 64.69,
      "Predicted_Volume": 36566.246969384854,
      "Lower_Threshold": 28089.580885337342,
      "Upper_Threshold": 45042.91305343236,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-27",
      "Volume": 38973,
      "Value_M_USD": 67.78,
      "Predicted_Volume": 29339.883254028617,
      "Lower_Threshold": 20863.217169981104,
      "Upper_Threshold": 37816.54933807613,
      "Anomaly": 1,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-28",
      "Volume": 14952,
      "Value_M_USD": 29.799999999999997,
      "Predicted_Volume": 16975.679463166918,
      "Lower_Threshold": 8499.013379119406,
      "Upper_Threshold": 25452.34554721443,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-29",
      "Volume": 15247,
      "Value_M_USD": 27.78,
      "Predicted_Volume": 14696.294734054904,
      "Lower_Threshold": 6219.628650007391,
      "Upper_Threshold": 23172.960818102416,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-30",
      "Volume": 37336,
      "Value_M_USD": 59.86,
      "Predicted_Volume": 31054.42525787036,
      "Lower_Threshold": 22577.759173822848,
      "Upper_Threshold": 39531.09134191787,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2024-12-31",
      "Volume": 38976,
      "Value_M_USD": 71.25,
      "Predicted_Volume": 36676.49406490576,
      "Lower_Threshold": 28199.82798085825,
      "Upper_Threshold": 45153.16014895328,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-01",
      "Volume": 38837,
      "Value_M_USD": 75.16,
      "Predicted_Volume": 36474.93637434013,
      "Lower_Threshold": 27998.27029029262,
      "Upper_Threshold": 44951.60245838764,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-02",
      "Volume": 34580,
      "Value_M_USD": 65.63,
      "Predicted_Volume": 36305.60784986733,
      "Lower_Threshold": 27828.941765819818,
      "Upper_Threshold": 44782.27393391484,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-03",
      "Volume": 36876,
      "Value_M_USD": 66.83,
      "Predicted_Volume": 36987.278757923996,
      "Lower_Threshold": 28510.612673876483,
      "Upper_Threshold": 45463.944841971505,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-04",
      "Volume": 14628,
      "Value_M_USD": 26.84,
      "Predicted_Volume": 16342.465190211105,
      "Lower_Threshold": 7865.799106163593,
      "Upper_Threshold": 24819.131274258616,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-05",
      "Volume": 15216,
      "Value_M_USD": 26.16,
      "Predicted_Volume": 14817.043526403366,
      "Lower_Threshold": 6340.377442355853,
      "Upper_Threshold": 23293.70961045088,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-06",
      "Volume": 36278,
      "Value_M_USD": 66.53,
      "Predicted_Volume": 37239.135574332875,
      "Lower_Threshold": 28762.469490285363,
      "Upper_Threshold": 45715.801658380384,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-07",
      "Volume": 36671,
      "Value_M_USD": 72.88,
      "Predicted_Volume": 38392.58673320034,
      "Lower_Threshold": 29915.920649152828,
      "Upper_Threshold": 46869.25281724785,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-08",
      "Volume": 37421,
      "Value_M_USD": 65.27000000000001,
      "Predicted_Volume": 39175.406252573375,
      "Lower_Threshold": 30698.740168525863,
      "Upper_Threshold": 47652.072336620884,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-09",
      "Volume": 38383,
      "Value_M_USD": 68.08,
      "Predicted_Volume": 34753.47573654695,
      "Lower_Threshold": 26276.809652499436,
      "Upper_Threshold": 43230.141820594465,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-10",
      "Volume": 34806,
      "Value_M_USD": 67.31,
      "Predicted_Volume": 35442.41511579511,
      "Lower_Threshold": 26965.7490317476,
      "Upper_Threshold": 43919.08119984262,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-11",
      "Volume": 13773,
      "Value_M_USD": 27.36,
      "Predicted_Volume": 16467.175962245914,
      "Lower_Threshold": 7990.509878198402,
      "Upper_Threshold": 24943.842046293426,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-12",
      "Volume": 14500,
      "Value_M_USD": 29.88,
      "Predicted_Volume": 14748.588113479029,
      "Lower_Threshold": 6271.922029431516,
      "Upper_Threshold": 23225.25419752654,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-13",
      "Volume": 37273,
      "Value_M_USD": 63.94,
      "Predicted_Volume": 36446.11252401264,
      "Lower_Threshold": 27969.44643996513,
      "Upper_Threshold": 44922.77860806015,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-14",
      "Volume": 39298,
      "Value_M_USD": 64.72,
      "Predicted_Volume": 36597.96508841588,
      "Lower_Threshold": 28121.299004368364,
      "Upper_Threshold": 45074.631172463385,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-15",
      "Volume": 36039,
      "Value_M_USD": 66.96,
      "Predicted_Volume": 38232.764535695605,
      "Lower_Threshold": 29756.098451648093,
      "Upper_Threshold": 46709.430619743114,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-16",
      "Volume": 34269,
      "Value_M_USD": 67.73,
      "Predicted_Volume": 38015.66391633583,
      "Lower_Threshold": 29538.997832288314,
      "Upper_Threshold": 46492.33000038334,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-17",
      "Volume": 36412,
      "Value_M_USD": 72.3,
      "Predicted_Volume": 33824.71133681268,
      "Lower_Threshold": 25348.04525276517,
      "Upper_Threshold": 42301.3774208602,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-18",
      "Volume": 15372,
      "Value_M_USD": 27.18,
      "Predicted_Volume": 15657.373135137948,
      "Lower_Threshold": 7180.707051090436,
      "Upper_Threshold": 24134.039219185463,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-19",
      "Volume": 15655,
      "Value_M_USD": 26.45,
      "Predicted_Volume": 14322.976391940363,
      "Lower_Threshold": 5846.310307892851,
      "Upper_Threshold": 22799.642475987876,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-20",
      "Volume": 37771,
      "Value_M_USD": 63.59,
      "Predicted_Volume": 37287.68012971955,
      "Lower_Threshold": 28811.014045672036,
      "Upper_Threshold": 45764.34621376706,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-21",
      "Volume": 36185,
      "Value_M_USD": 65.73,
      "Predicted_Volume": 38626.64529358468,
      "Lower_Threshold": 30149.97920953717,
      "Upper_Threshold": 47103.3113776322,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-22",
      "Volume": 38695,
      "Value_M_USD": 69.68,
      "Predicted_Volume": 36941.87043602091,
      "Lower_Threshold": 28465.204351973396,
      "Upper_Threshold": 45418.53652006842,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-23",
      "Volume": 38826,
      "Value_M_USD": 71.9,
      "Predicted_Volume": 34275.25708129082,
      "Lower_Threshold": 25798.59099724331,
      "Upper_Threshold": 42751.92316533833,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-24",
      "Volume": 37084,
      "Value_M_USD": 70.56,
      "Predicted_Volume": 34944.94022933204,
      "Lower_Threshold": 26468.274145284526,
      "Upper_Threshold": 43421.606313379554,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-25",
      "Volume": 16624,
      "Value_M_USD": 28.48,
      "Predicted_Volume": 16826.2300021798,
      "Lower_Threshold": 8349.563918132288,
      "Upper_Threshold": 25302.896086227312,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-26",
      "Volume": 15124,
      "Value_M_USD": 25.669999999999998,
      "Predicted_Volume": 14840.904105395546,
      "Lower_Threshold": 6364.238021348034,
      "Upper_Threshold": 23317.57018944306,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-27",
      "Volume": 39247,
      "Value_M_USD": 72.18,
      "Predicted_Volume": 37417.29533854704,
      "Lower_Threshold": 28940.629254499527,
      "Upper_Threshold": 45893.961422594555,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-28",
      "Volume": 36180,
      "Value_M_USD": 73.77,
      "Predicted_Volume": 35816.025336003964,
      "Lower_Threshold": 27339.35925195645,
      "Upper_Threshold": 44292.69142005147,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-29",
      "Volume": 38875,
      "Value_M_USD": 64.17,
      "Predicted_Volume": 38783.72550972418,
      "Lower_Threshold": 30307.059425676667,
      "Upper_Threshold": 47260.391593771696,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-30",
      "Volume": 37164,
      "Value_M_USD": 64.35,
      "Predicted_Volume": 37607.60465576182,
      "Lower_Threshold": 29130.938571714305,
      "Upper_Threshold": 46084.27073980933,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-01-31",
      "Volume": 37552,
      "Value_M_USD": 67.57,
      "Predicted_Volume": 35337.421566825105,
      "Lower_Threshold": 26860.755482777593,
      "Upper_Threshold": 43814.08765087262,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-01",
      "Volume": 15530,
      "Value_M_USD": 26.71,
      "Predicted_Volume": 17594.998675552277,
      "Lower_Threshold": 9118.332591504764,
      "Upper_Threshold": 26071.66475959979,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-02",
      "Volume": 15165,
      "Value_M_USD": 27.82,
      "Predicted_Volume": 14537.13839462569,
      "Lower_Threshold": 6060.472310578178,
      "Upper_Threshold": 23013.804478673203,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-03",
      "Volume": 37848,
      "Value_M_USD": 70.01,
      "Predicted_Volume": 38573.58018292398,
      "Lower_Threshold": 30096.914098876467,
      "Upper_Threshold": 47050.24626697149,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-04",
      "Volume": 38916,
      "Value_M_USD": 67.46,
      "Predicted_Volume": 35926.10187490555,
      "Lower_Threshold": 27449.43579085804,
      "Upper_Threshold": 44402.76795895306,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-05",
      "Volume": 37913,
      "Value_M_USD": 66.08,
      "Predicted_Volume": 38971.80675185335,
      "Lower_Threshold": 30495.140667805837,
      "Upper_Threshold": 47448.47283590086,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-06",
      "Volume": 36065,
      "Value_M_USD": 65.78,
      "Predicted_Volume": 36584.58071047814,
      "Lower_Threshold": 28107.91462643063,
      "Upper_Threshold": 45061.24679452565,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-07",
      "Volume": 36866,
      "Value_M_USD": 75.17,
      "Predicted_Volume": 35669.34823106872,
      "Lower_Threshold": 27192.682147021205,
      "Upper_Threshold": 44146.014315116234,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-08",
      "Volume": 15182,
      "Value_M_USD": 29.6,
      "Predicted_Volume": 16738.720548285186,
      "Lower_Threshold": 8262.054464237674,
      "Upper_Threshold": 25215.3866323327,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-09",
      "Volume": 13931,
      "Value_M_USD": 6.03,
      "Predicted_Volume": 14571.908147717182,
      "Lower_Threshold": 6095.24206366967,
      "Upper_Threshold": 23048.574231764695,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-10",
      "Volume": 39846,
      "Value_M_USD": 67.78,
      "Predicted_Volume": 37576.15458800193,
      "Lower_Threshold": 29099.48850395442,
      "Upper_Threshold": 46052.82067204945,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-11",
      "Volume": 38407,
      "Value_M_USD": 70.89,
      "Predicted_Volume": 38188.294407337664,
      "Lower_Threshold": 29711.62832329015,
      "Upper_Threshold": 46664.96049138518,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-12",
      "Volume": 36704,
      "Value_M_USD": 69.84,
      "Predicted_Volume": 38579.34228824759,
      "Lower_Threshold": 30102.67620420008,
      "Upper_Threshold": 47056.00837229511,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-13",
      "Volume": 36636,
      "Value_M_USD": 67.25,
      "Predicted_Volume": 35835.04898192662,
      "Lower_Threshold": 27358.38289787911,
      "Upper_Threshold": 44311.71506597413,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-14",
      "Volume": 37050,
      "Value_M_USD": 71.59,
      "Predicted_Volume": 35189.960502517206,
      "Lower_Threshold": 26713.294418469693,
      "Upper_Threshold": 43666.626586564715,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-15",
      "Volume": 14623,
      "Value_M_USD": 26.07,
      "Predicted_Volume": 16642.097410705093,
      "Lower_Threshold": 8165.431326657581,
      "Upper_Threshold": 25118.763494752606,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-16",
      "Volume": 13632,
      "Value_M_USD": 27.53,
      "Predicted_Volume": 13718.004257473887,
      "Lower_Threshold": 5241.338173426375,
      "Upper_Threshold": 22194.6703415214,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-17",
      "Volume": 38906,
      "Value_M_USD": 72.03999999999999,
      "Predicted_Volume": 39184.03703473782,
      "Lower_Threshold": 30707.370950690307,
      "Upper_Threshold": 47660.70311878533,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-18",
      "Volume": 38904,
      "Value_M_USD": 72.64,
      "Predicted_Volume": 37878.93353308794,
      "Lower_Threshold": 29402.267449040428,
      "Upper_Threshold": 46355.59961713545,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-19",
      "Volume": 37431,
      "Value_M_USD": 70.48,
      "Predicted_Volume": 37674.483697331154,
      "Lower_Threshold": 29197.81761328364,
      "Upper_Threshold": 46151.14978137867,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-20",
      "Volume": 37718,
      "Value_M_USD": 71.67999999999999,
      "Predicted_Volume": 36427.705270109145,
      "Lower_Threshold": 27951.039186061633,
      "Upper_Threshold": 44904.371354156654,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-21",
      "Volume": 36399,
      "Value_M_USD": 69.25,
      "Predicted_Volume": 35487.06114853892,
      "Lower_Threshold": 27010.39506449141,
      "Upper_Threshold": 43963.72723258643,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-22",
      "Volume": 14282,
      "Value_M_USD": 27.900000000000002,
      "Predicted_Volume": 16338.566702895338,
      "Lower_Threshold": 7861.900618847825,
      "Upper_Threshold": 24815.232786942848,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-23",
      "Volume": 14679,
      "Value_M_USD": 29.63,
      "Predicted_Volume": 13457.87333893853,
      "Lower_Threshold": 4981.207254891018,
      "Upper_Threshold": 21934.539422986043,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-24",
      "Volume": 37128,
      "Value_M_USD": 66.67,
      "Predicted_Volume": 38354.20564176069,
      "Lower_Threshold": 29877.539557713175,
      "Upper_Threshold": 46830.8717258082,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-25",
      "Volume": 36188,
      "Value_M_USD": 70.09,
      "Predicted_Volume": 38254.915282884846,
      "Lower_Threshold": 29778.249198837333,
      "Upper_Threshold": 46731.581366932354,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-26",
      "Volume": 36387,
      "Value_M_USD": 66.17,
      "Predicted_Volume": 38051.14260088707,
      "Lower_Threshold": 29574.476516839557,
      "Upper_Threshold": 46527.808684934585,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-27",
      "Volume": 38876,
      "Value_M_USD": 67.78999999999999,
      "Predicted_Volume": 37134.22935847776,
      "Lower_Threshold": 28657.563274430246,
      "Upper_Threshold": 45610.895442525274,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-02-28",
      "Volume": 36547,
      "Value_M_USD": 72.09,
      "Predicted_Volume": 35043.03811732653,
      "Lower_Threshold": 26566.372033279014,
      "Upper_Threshold": 43519.70420137404,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-01",
      "Volume": 14944,
      "Value_M_USD": 28.0,
      "Predicted_Volume": 16253.086351355802,
      "Lower_Threshold": 7776.420267308289,
      "Upper_Threshold": 24729.752435403316,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-02",
      "Volume": 16202,
      "Value_M_USD": 30.35,
      "Predicted_Volume": 14318.471445893681,
      "Lower_Threshold": 5841.805361846169,
      "Upper_Threshold": 22795.137529941196,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-03",
      "Volume": 39292,
      "Value_M_USD": 67.01,
      "Predicted_Volume": 36971.963391700665,
      "Lower_Threshold": 28495.297307653153,
      "Upper_Threshold": 45448.62947574818,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-04",
      "Volume": 36799,
      "Value_M_USD": 69.22,
      "Predicted_Volume": 36070.722264092765,
      "Lower_Threshold": 27594.056180045252,
      "Upper_Threshold": 44547.38834814027,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-05",
      "Volume": 38419,
      "Value_M_USD": 72.37,
      "Predicted_Volume": 37089.457794596085,
      "Lower_Threshold": 28612.791710548572,
      "Upper_Threshold": 45566.1238786436,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-06",
      "Volume": 36976,
      "Value_M_USD": 71.84,
      "Predicted_Volume": 37741.38073753309,
      "Lower_Threshold": 29264.714653485575,
      "Upper_Threshold": 46218.0468215806,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-07",
      "Volume": 36076,
      "Value_M_USD": 66.18,
      "Predicted_Volume": 34921.34199275016,
      "Lower_Threshold": 26444.675908702648,
      "Upper_Threshold": 43398.008076797676,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-08",
      "Volume": 15262,
      "Value_M_USD": 28.080000000000002,
      "Predicted_Volume": 16288.604963749622,
      "Lower_Threshold": 7811.938879702109,
      "Upper_Threshold": 24765.271047797134,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-09",
      "Volume": 15553,
      "Value_M_USD": 31.155,
      "Predicted_Volume": 15241.61770584784,
      "Lower_Threshold": 6764.951621800328,
      "Upper_Threshold": 23718.28378989535,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-10",
      "Volume": 10326,
      "Value_M_USD": 68.50999999999999,
      "Predicted_Volume": 38656.400794634574,
      "Lower_Threshold": 30179.73471058706,
      "Upper_Threshold": 47133.06687868209,
      "Anomaly": -1,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-11",
      "Volume": 37577,
      "Value_M_USD": 66.63,
      "Predicted_Volume": 37301.73149085374,
      "Lower_Threshold": 28825.065406806225,
      "Upper_Threshold": 45778.397574901246,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-12",
      "Volume": 38613,
      "Value_M_USD": 70.73,
      "Predicted_Volume": 38176.35094094476,
      "Lower_Threshold": 29699.684856897245,
      "Upper_Threshold": 46653.01702499227,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-13",
      "Volume": 41774,
      "Value_M_USD": 76.36,
      "Predicted_Volume": 38412.26608157308,
      "Lower_Threshold": 29935.599997525565,
      "Upper_Threshold": 46888.93216562059,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-14",
      "Volume": 36694,
      "Value_M_USD": 65.88,
      "Predicted_Volume": 36664.20533747762,
      "Lower_Threshold": 28187.53925343011,
      "Upper_Threshold": 45140.87142152514,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-15",
      "Volume": 16061,
      "Value_M_USD": 28.82,
      "Predicted_Volume": 18871.83209950351,
      "Lower_Threshold": 10395.166015455998,
      "Upper_Threshold": 27348.498183551023,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-16",
      "Volume": 15751,
      "Value_M_USD": 29.14,
      "Predicted_Volume": 16641.25325118466,
      "Lower_Threshold": 8164.587167137146,
      "Upper_Threshold": 25117.91933523217,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-17",
      "Volume": 36392,
      "Value_M_USD": 69.3,
      "Predicted_Volume": 17269.795899513614,
      "Lower_Threshold": 8793.129815466102,
      "Upper_Threshold": 25746.461983561127,
      "Anomaly": 1,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-18",
      "Volume": 35624,
      "Value_M_USD": 64.59,
      "Predicted_Volume": 36999.045132055595,
      "Lower_Threshold": 28522.379048008082,
      "Upper_Threshold": 45475.71121610311,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-19",
      "Volume": 38275,
      "Value_M_USD": 70.12,
      "Predicted_Volume": 38646.01209209772,
      "Lower_Threshold": 30169.34600805021,
      "Upper_Threshold": 47122.67817614523,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-20",
      "Volume": 36307,
      "Value_M_USD": 67.84,
      "Predicted_Volume": 40137.377232377294,
      "Lower_Threshold": 31660.71114832978,
      "Upper_Threshold": 48614.04331642481,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-21",
      "Volume": 37787,
      "Value_M_USD": 69.42,
      "Predicted_Volume": 35283.12284818245,
      "Lower_Threshold": 26806.45676413494,
      "Upper_Threshold": 43759.78893222996,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-22",
      "Volume": 14244,
      "Value_M_USD": 27.09,
      "Predicted_Volume": 17418.35015211215,
      "Lower_Threshold": 8941.684068064638,
      "Upper_Threshold": 25895.016236159663,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-23",
      "Volume": 15415,
      "Value_M_USD": 28.41,
      "Predicted_Volume": 15430.484830390718,
      "Lower_Threshold": 6953.818746343206,
      "Upper_Threshold": 23907.15091443823,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-24",
      "Volume": 35789,
      "Value_M_USD": 70.59,
      "Predicted_Volume": 36632.42565025759,
      "Lower_Threshold": 28155.759566210076,
      "Upper_Threshold": 45109.0917343051,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-25",
      "Volume": 38883,
      "Value_M_USD": 67.33,
      "Predicted_Volume": 35855.2908966158,
      "Lower_Threshold": 27378.624812568287,
      "Upper_Threshold": 44331.95698066331,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-26",
      "Volume": 36363,
      "Value_M_USD": 67.16,
      "Predicted_Volume": 38725.64417974972,
      "Lower_Threshold": 30248.978095702205,
      "Upper_Threshold": 47202.31026379723,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-27",
      "Volume": 39456,
      "Value_M_USD": 64.75,
      "Predicted_Volume": 36282.70242958438,
      "Lower_Threshold": 27806.036345536868,
      "Upper_Threshold": 44759.368513631896,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-28",
      "Volume": 39028,
      "Value_M_USD": 70.19,
      "Predicted_Volume": 36141.88392638897,
      "Lower_Threshold": 27665.217842341455,
      "Upper_Threshold": 44618.55001043648,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-29",
      "Volume": 15072,
      "Value_M_USD": 25.42,
      "Predicted_Volume": 16312.389022299292,
      "Lower_Threshold": 7835.72293825178,
      "Upper_Threshold": 24789.055106346805,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-30",
      "Volume": 15588,
      "Value_M_USD": 27.3,
      "Predicted_Volume": 15060.652984412165,
      "Lower_Threshold": 6583.986900364653,
      "Upper_Threshold": 23537.319068459678,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-03-31",
      "Volume": 36967,
      "Value_M_USD": 69.96000000000001,
      "Predicted_Volume": 35944.195970429326,
      "Lower_Threshold": 27467.529886381813,
      "Upper_Threshold": 44420.862054476835,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-01",
      "Volume": 35703,
      "Value_M_USD": 70.67,
      "Predicted_Volume": 38155.47784859982,
      "Lower_Threshold": 29678.811764552305,
      "Upper_Threshold": 46632.143932647334,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-02",
      "Volume": 39469,
      "Value_M_USD": 68.82,
      "Predicted_Volume": 37032.381961568506,
      "Lower_Threshold": 28555.715877520994,
      "Upper_Threshold": 45509.048045616015,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-03",
      "Volume": 39603,
      "Value_M_USD": 70.22,
      "Predicted_Volume": 38330.33807171858,
      "Lower_Threshold": 29853.671987671067,
      "Upper_Threshold": 46807.00415576609,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-04",
      "Volume": 37631,
      "Value_M_USD": 74.23,
      "Predicted_Volume": 37217.58878231952,
      "Lower_Threshold": 28740.92269827201,
      "Upper_Threshold": 45694.25486636703,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-05",
      "Volume": 15101,
      "Value_M_USD": 28.82,
      "Predicted_Volume": 16824.741134962744,
      "Lower_Threshold": 8348.075050915231,
      "Upper_Threshold": 25301.407219010256,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-06",
      "Volume": 15534,
      "Value_M_USD": 27.759999999999998,
      "Predicted_Volume": 15044.02730851228,
      "Lower_Threshold": 6567.361224464768,
      "Upper_Threshold": 23520.69339255979,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-07",
      "Volume": 37756,
      "Value_M_USD": 73.05,
      "Predicted_Volume": 36879.9570095742,
      "Lower_Threshold": 28403.29092552669,
      "Upper_Threshold": 45356.62309362172,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-08",
      "Volume": 37937,
      "Value_M_USD": 73.48,
      "Predicted_Volume": 35657.76885261342,
      "Lower_Threshold": 27181.10276856591,
      "Upper_Threshold": 44134.43493666094,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-09",
      "Volume": 39102,
      "Value_M_USD": 72.25,
      "Predicted_Volume": 39510.72600212092,
      "Lower_Threshold": 31034.05991807341,
      "Upper_Threshold": 47987.39208616843,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-10",
      "Volume": 38912,
      "Value_M_USD": 71.01,
      "Predicted_Volume": 38580.48446949783,
      "Lower_Threshold": 30103.81838545032,
      "Upper_Threshold": 47057.15055354535,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-11",
      "Volume": 40024,
      "Value_M_USD": 78.18,
      "Predicted_Volume": 36010.94648804791,
      "Lower_Threshold": 27534.2804040004,
      "Upper_Threshold": 44487.61257209543,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-12",
      "Volume": 15155,
      "Value_M_USD": 28.46,
      "Predicted_Volume": 16716.687125443976,
      "Lower_Threshold": 8240.021041396463,
      "Upper_Threshold": 25193.353209491488,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-13",
      "Volume": 14801,
      "Value_M_USD": 32.67,
      "Predicted_Volume": 15051.775558003066,
      "Lower_Threshold": 6575.109473955554,
      "Upper_Threshold": 23528.44164205058,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-14",
      "Volume": 34740,
      "Value_M_USD": 66.68,
      "Predicted_Volume": 37471.8947685999,
      "Lower_Threshold": 28995.22868455239,
      "Upper_Threshold": 45948.56085264741,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-15",
      "Volume": 38553,
      "Value_M_USD": 76.61,
      "Predicted_Volume": 37416.063005792006,
      "Lower_Threshold": 28939.396921744494,
      "Upper_Threshold": 45892.729089839515,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-16",
      "Volume": 38132,
      "Value_M_USD": 67.94,
      "Predicted_Volume": 39184.22550420343,
      "Lower_Threshold": 30707.559420155918,
      "Upper_Threshold": 47660.89158825095,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-17",
      "Volume": 38548,
      "Value_M_USD": 70.53,
      "Predicted_Volume": 38294.02536884183,
      "Lower_Threshold": 29817.35928479432,
      "Upper_Threshold": 46770.69145288934,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-18",
      "Volume": 37624,
      "Value_M_USD": 70.08,
      "Predicted_Volume": 38166.081719234164,
      "Lower_Threshold": 29689.41563518665,
      "Upper_Threshold": 46642.74780328167,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-19",
      "Volume": 15868,
      "Value_M_USD": 29.93,
      "Predicted_Volume": 17139.727628664303,
      "Lower_Threshold": 8663.06154461679,
      "Upper_Threshold": 25616.393712711815,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-20",
      "Volume": 15682,
      "Value_M_USD": 29.549999999999997,
      "Predicted_Volume": 14717.817804347906,
      "Lower_Threshold": 6241.151720300393,
      "Upper_Threshold": 23194.483888395418,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-21",
      "Volume": 37328,
      "Value_M_USD": 76.26,
      "Predicted_Volume": 35337.22662737785,
      "Lower_Threshold": 26860.56054333034,
      "Upper_Threshold": 43813.89271142536,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-22",
      "Volume": 38631,
      "Value_M_USD": 67.83,
      "Predicted_Volume": 38040.191768666686,
      "Lower_Threshold": 29563.525684619173,
      "Upper_Threshold": 46516.857852714194,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-23",
      "Volume": 38115,
      "Value_M_USD": 72.22,
      "Predicted_Volume": 38607.654226414874,
      "Lower_Threshold": 30130.98814236736,
      "Upper_Threshold": 47084.32031046238,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-24",
      "Volume": 34925,
      "Value_M_USD": 74.25,
      "Predicted_Volume": 37931.98191918995,
      "Lower_Threshold": 29455.31583514244,
      "Upper_Threshold": 46408.64800323747,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-25",
      "Volume": 35613,
      "Value_M_USD": 64.94,
      "Predicted_Volume": 36051.5945207603,
      "Lower_Threshold": 27574.928436712788,
      "Upper_Threshold": 44528.260604807816,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-26",
      "Volume": 15077,
      "Value_M_USD": 26.51,
      "Predicted_Volume": 17262.407644369632,
      "Lower_Threshold": 8785.74156032212,
      "Upper_Threshold": 25739.073728417145,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-27",
      "Volume": 14663,
      "Value_M_USD": 27.95,
      "Predicted_Volume": 15319.893395902742,
      "Lower_Threshold": 6843.227311855229,
      "Upper_Threshold": 23796.559479950254,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-28",
      "Volume": 37504,
      "Value_M_USD": 67.86999999999999,
      "Predicted_Volume": 37604.75850622114,
      "Lower_Threshold": 29128.092422173624,
      "Upper_Threshold": 46081.42459026865,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-29",
      "Volume": 37838,
      "Value_M_USD": 71.42999999999999,
      "Predicted_Volume": 38427.21470336981,
      "Lower_Threshold": 29950.5486193223,
      "Upper_Threshold": 46903.88078741732,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-04-30",
      "Volume": 37698,
      "Value_M_USD": 70.8,
      "Predicted_Volume": 38925.33005314163,
      "Lower_Threshold": 30448.66396909412,
      "Upper_Threshold": 47401.99613718914,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-01",
      "Volume": 38709,
      "Value_M_USD": 69.4,
      "Predicted_Volume": 35274.65543836839,
      "Lower_Threshold": 26797.98935432088,
      "Upper_Threshold": 43751.32152241591,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-02",
      "Volume": 37057,
      "Value_M_USD": 69.22,
      "Predicted_Volume": 34596.55875268299,
      "Lower_Threshold": 26119.89266863548,
      "Upper_Threshold": 43073.2248367305,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-03",
      "Volume": 14498,
      "Value_M_USD": 30.61,
      "Predicted_Volume": 16933.45948041895,
      "Lower_Threshold": 8456.793396371439,
      "Upper_Threshold": 25410.125564466463,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-04",
      "Volume": 15129,
      "Value_M_USD": 28.299999999999997,
      "Predicted_Volume": 14493.031861166142,
      "Lower_Threshold": 6016.36577711863,
      "Upper_Threshold": 22969.697945213655,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-05",
      "Volume": 39303,
      "Value_M_USD": 74.86,
      "Predicted_Volume": 37369.24573919635,
      "Lower_Threshold": 28892.579655148835,
      "Upper_Threshold": 45845.91182324386,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-06",
      "Volume": 40054,
      "Value_M_USD": 73.72,
      "Predicted_Volume": 37486.716940942584,
      "Lower_Threshold": 29010.05085689507,
      "Upper_Threshold": 45963.38302499009,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-07",
      "Volume": 37899,
      "Value_M_USD": 68.22,
      "Predicted_Volume": 38396.781224520215,
      "Lower_Threshold": 29920.115140472702,
      "Upper_Threshold": 46873.44730856773,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-08",
      "Volume": 39165,
      "Value_M_USD": 75.46000000000001,
      "Predicted_Volume": 38077.94658858227,
      "Lower_Threshold": 29601.28050453476,
      "Upper_Threshold": 46554.61267262978,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-09",
      "Volume": 36052,
      "Value_M_USD": 67.91,
      "Predicted_Volume": 35469.40830605789,
      "Lower_Threshold": 26992.74222201038,
      "Upper_Threshold": 43946.07439010541,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-10",
      "Volume": 15546,
      "Value_M_USD": 31.220000000000002,
      "Predicted_Volume": 16248.116967063675,
      "Lower_Threshold": 7771.450883016163,
      "Upper_Threshold": 24724.78305111119,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-11",
      "Volume": 15246,
      "Value_M_USD": 47.975,
      "Predicted_Volume": 14436.468048511182,
      "Lower_Threshold": 5959.80196446367,
      "Upper_Threshold": 22913.134132558695,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-12",
      "Volume": 39836,
      "Value_M_USD": 76.58,
      "Predicted_Volume": 38659.02017750872,
      "Lower_Threshold": 30182.354093461207,
      "Upper_Threshold": 47135.68626155623,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-13",
      "Volume": 37453,
      "Value_M_USD": 65.5,
      "Predicted_Volume": 39100.01521075657,
      "Lower_Threshold": 30623.349126709054,
      "Upper_Threshold": 47576.681294804075,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-14",
      "Volume": 36966,
      "Value_M_USD": 67.15,
      "Predicted_Volume": 38481.47764030475,
      "Lower_Threshold": 30004.81155625724,
      "Upper_Threshold": 46958.14372435227,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-15",
      "Volume": 37659,
      "Value_M_USD": 71.29,
      "Predicted_Volume": 38195.4370298306,
      "Lower_Threshold": 29718.77094578309,
      "Upper_Threshold": 46672.10311387811,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-16",
      "Volume": 38997,
      "Value_M_USD": 73.56,
      "Predicted_Volume": 34620.94275424323,
      "Lower_Threshold": 26144.27667019572,
      "Upper_Threshold": 43097.60883829075,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-17",
      "Volume": 15808,
      "Value_M_USD": 27.080000000000002,
      "Predicted_Volume": 17017.484370130456,
      "Lower_Threshold": 8540.818286082944,
      "Upper_Threshold": 25494.15045417797,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-18",
      "Volume": 15775,
      "Value_M_USD": 28.27,
      "Predicted_Volume": 14830.44446607637,
      "Lower_Threshold": 6353.778382028857,
      "Upper_Threshold": 23307.11055012388,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-19",
      "Volume": 38152,
      "Value_M_USD": 80.89999999999999,
      "Predicted_Volume": 39019.135262193624,
      "Lower_Threshold": 30542.46917814611,
      "Upper_Threshold": 47495.80134624113,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-20",
      "Volume": 38186,
      "Value_M_USD": 69.86,
      "Predicted_Volume": 36957.35074655049,
      "Lower_Threshold": 28480.684662502976,
      "Upper_Threshold": 45434.016830598004,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-21",
      "Volume": 39223,
      "Value_M_USD": 70.25,
      "Predicted_Volume": 37458.67863594158,
      "Lower_Threshold": 28982.012551894066,
      "Upper_Threshold": 45935.344719989094,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-22",
      "Volume": 38006,
      "Value_M_USD": 67.12,
      "Predicted_Volume": 36862.75859320391,
      "Lower_Threshold": 28386.092509156395,
      "Upper_Threshold": 45339.424677251416,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-23",
      "Volume": 36558,
      "Value_M_USD": 75.68,
      "Predicted_Volume": 36944.11555809039,
      "Lower_Threshold": 28467.449474042874,
      "Upper_Threshold": 45420.781642137896,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-24",
      "Volume": 17042,
      "Value_M_USD": 28.880000000000003,
      "Predicted_Volume": 17111.561542162726,
      "Lower_Threshold": 8634.895458115214,
      "Upper_Threshold": 25588.22762621024,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-25",
      "Volume": 15637,
      "Value_M_USD": 28.84,
      "Predicted_Volume": 14938.907760398406,
      "Lower_Threshold": 6462.241676350894,
      "Upper_Threshold": 23415.57384444592,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-26",
      "Volume": 36754,
      "Value_M_USD": 67.73,
      "Predicted_Volume": 37788.19192667565,
      "Lower_Threshold": 29311.52584262814,
      "Upper_Threshold": 46264.85801072317,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-27",
      "Volume": 37984,
      "Value_M_USD": 71.42,
      "Predicted_Volume": 37487.728140067156,
      "Lower_Threshold": 29011.062056019644,
      "Upper_Threshold": 45964.39422411467,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-28",
      "Volume": 37951,
      "Value_M_USD": 73.62,
      "Predicted_Volume": 39183.18702806515,
      "Lower_Threshold": 30706.520944017637,
      "Upper_Threshold": 47659.85311211266,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-29",
      "Volume": 36789,
      "Value_M_USD": 75.66,
      "Predicted_Volume": 37248.566872687836,
      "Lower_Threshold": 28771.900788640323,
      "Upper_Threshold": 45725.232956735344,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-30",
      "Volume": 38048,
      "Value_M_USD": 70.59,
      "Predicted_Volume": 34969.653058159354,
      "Lower_Threshold": 26492.986974111842,
      "Upper_Threshold": 43446.31914220686,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-05-31",
      "Volume": 15207,
      "Value_M_USD": 29.89,
      "Predicted_Volume": 18050.446880356503,
      "Lower_Threshold": 9573.78079630899,
      "Upper_Threshold": 26527.112964404016,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-01",
      "Volume": 15374,
      "Value_M_USD": 26.83,
      "Predicted_Volume": 15170.960109316311,
      "Lower_Threshold": 6694.294025268799,
      "Upper_Threshold": 23647.626193363823,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-02",
      "Volume": 40239,
      "Value_M_USD": 73.38,
      "Predicted_Volume": 36782.423421438354,
      "Lower_Threshold": 28305.75733739084,
      "Upper_Threshold": 45259.08950548587,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-03",
      "Volume": 37137,
      "Value_M_USD": 73.48,
      "Predicted_Volume": 37553.95143977304,
      "Lower_Threshold": 29077.285355725526,
      "Upper_Threshold": 46030.61752382055,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-04",
      "Volume": 36019,
      "Value_M_USD": 69.65,
      "Predicted_Volume": 38579.746411352775,
      "Lower_Threshold": 30103.080327305262,
      "Upper_Threshold": 47056.41249540029,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-05",
      "Volume": 39287,
      "Value_M_USD": 66.72,
      "Predicted_Volume": 36284.884862727464,
      "Lower_Threshold": 27808.21877867995,
      "Upper_Threshold": 44761.55094677498,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-06",
      "Volume": 38284,
      "Value_M_USD": 67.3,
      "Predicted_Volume": 36122.30705135779,
      "Lower_Threshold": 27645.64096731028,
      "Upper_Threshold": 44598.97313540531,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-07",
      "Volume": 15441,
      "Value_M_USD": 30.09,
      "Predicted_Volume": 16887.06270226396,
      "Lower_Threshold": 8410.396618216448,
      "Upper_Threshold": 25363.728786311473,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-08",
      "Volume": 15285,
      "Value_M_USD": 29.4,
      "Predicted_Volume": 14880.336719840514,
      "Lower_Threshold": 6403.670635793002,
      "Upper_Threshold": 23357.002803888026,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-09",
      "Volume": 37197,
      "Value_M_USD": 74.91,
      "Predicted_Volume": 39469.10493393155,
      "Lower_Threshold": 30992.438849884038,
      "Upper_Threshold": 47945.77101797906,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-10",
      "Volume": 39261,
      "Value_M_USD": 66.92,
      "Predicted_Volume": 36849.19234477569,
      "Lower_Threshold": 28372.52626072818,
      "Upper_Threshold": 45325.85842882321,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-11",
      "Volume": 36187,
      "Value_M_USD": 69.85,
      "Predicted_Volume": 36829.568399191965,
      "Lower_Threshold": 28352.902315144453,
      "Upper_Threshold": 45306.234483239474,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-12",
      "Volume": 39516,
      "Value_M_USD": 69.42999999999999,
      "Predicted_Volume": 38411.068585374764,
      "Lower_Threshold": 29934.40250132725,
      "Upper_Threshold": 46887.73466942228,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-13",
      "Volume": 38253,
      "Value_M_USD": 75.21000000000001,
      "Predicted_Volume": 36344.59963495297,
      "Lower_Threshold": 27867.933550905454,
      "Upper_Threshold": 44821.26571900048,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-14",
      "Volume": 15017,
      "Value_M_USD": 30.240000000000002,
      "Predicted_Volume": 17113.12847414577,
      "Lower_Threshold": 8636.462390098259,
      "Upper_Threshold": 25589.794558193284,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-15",
      "Volume": 16543,
      "Value_M_USD": 29.05,
      "Predicted_Volume": 14872.795460431053,
      "Lower_Threshold": 6396.12937638354,
      "Upper_Threshold": 23349.461544478567,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-16",
      "Volume": 37051,
      "Value_M_USD": 70.36,
      "Predicted_Volume": 36988.270040518066,
      "Lower_Threshold": 28511.603956470553,
      "Upper_Threshold": 45464.936124565575,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-17",
      "Volume": 35106,
      "Value_M_USD": 76.42999999999999,
      "Predicted_Volume": 38509.11726274191,
      "Lower_Threshold": 30032.451178694395,
      "Upper_Threshold": 46985.78334678942,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-18",
      "Volume": 42962,
      "Value_M_USD": 69.46,
      "Predicted_Volume": 36792.18166257085,
      "Lower_Threshold": 28315.51557852334,
      "Upper_Threshold": 45268.84774661837,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-19",
      "Volume": 34912,
      "Value_M_USD": 68.35,
      "Predicted_Volume": 38267.93709526281,
      "Lower_Threshold": 29791.271011215296,
      "Upper_Threshold": 46744.60317931032,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-20",
      "Volume": 36472,
      "Value_M_USD": 75.60000000000001,
      "Predicted_Volume": 36725.340554627735,
      "Lower_Threshold": 28248.674470580223,
      "Upper_Threshold": 45202.006638675244,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-21",
      "Volume": 16365,
      "Value_M_USD": 30.64,
      "Predicted_Volume": 16330.239645448748,
      "Lower_Threshold": 7853.573561401236,
      "Upper_Threshold": 24806.905729496262,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-22",
      "Volume": 15180,
      "Value_M_USD": 29.380000000000003,
      "Predicted_Volume": 15647.878523440238,
      "Lower_Threshold": 7171.212439392726,
      "Upper_Threshold": 24124.54460748775,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-23",
      "Volume": 38053,
      "Value_M_USD": 71.29,
      "Predicted_Volume": 37063.653073848654,
      "Lower_Threshold": 28586.986989801142,
      "Upper_Threshold": 45540.31915789617,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-24",
      "Volume": 35637,
      "Value_M_USD": 73.92999999999999,
      "Predicted_Volume": 35156.58900947781,
      "Lower_Threshold": 26679.922925430295,
      "Upper_Threshold": 43633.255093525324,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-25",
      "Volume": 40262,
      "Value_M_USD": 76.75,
      "Predicted_Volume": 42314.9374992441,
      "Lower_Threshold": 33838.27141519659,
      "Upper_Threshold": 50791.60358329161,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-26",
      "Volume": 36599,
      "Value_M_USD": 70.84,
      "Predicted_Volume": 34765.68822280447,
      "Lower_Threshold": 26289.022138756958,
      "Upper_Threshold": 43242.35430685198,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-27",
      "Volume": 36925,
      "Value_M_USD": 74.98,
      "Predicted_Volume": 35037.089526665986,
      "Lower_Threshold": 26560.423442618474,
      "Upper_Threshold": 43513.7556107135,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-28",
      "Volume": 4596,
      "Value_M_USD": 28.58,
      "Predicted_Volume": 17417.77165543374,
      "Lower_Threshold": 8941.105571386226,
      "Upper_Threshold": 25894.43773948125,
      "Anomaly": -1,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-29",
      "Volume": 15852,
      "Value_M_USD": 29.05,
      "Predicted_Volume": 15316.817375190945,
      "Lower_Threshold": 6840.151291143433,
      "Upper_Threshold": 23793.483459238458,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-06-30",
      "Volume": 38052,
      "Value_M_USD": 74.13,
      "Predicted_Volume": 37837.08267518591,
      "Lower_Threshold": 29360.4165911384,
      "Upper_Threshold": 46313.74875923342,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-01",
      "Volume": 39432,
      "Value_M_USD": 78.62,
      "Predicted_Volume": 36678.493170920294,
      "Lower_Threshold": 28201.82708687278,
      "Upper_Threshold": 45155.1592549678,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-02",
      "Volume": 38543,
      "Value_M_USD": 67.52,
      "Predicted_Volume": 41199.363464779555,
      "Lower_Threshold": 32722.697380732043,
      "Upper_Threshold": 49676.029548827064,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-03",
      "Volume": 38386,
      "Value_M_USD": 70.77000000000001,
      "Predicted_Volume": 37296.89647043284,
      "Lower_Threshold": 28820.230386385327,
      "Upper_Threshold": 45773.56255448035,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-04",
      "Volume": 34773,
      "Value_M_USD": 75.19,
      "Predicted_Volume": 36294.50489365896,
      "Lower_Threshold": 27817.838809611447,
      "Upper_Threshold": 44771.17097770647,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-05",
      "Volume": 14260,
      "Value_M_USD": 29.310000000000002,
      "Predicted_Volume": 9115.230835836304,
      "Lower_Threshold": 638.5647517887919,
      "Upper_Threshold": 17591.896919883817,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-06",
      "Volume": 15066,
      "Value_M_USD": 27.34,
      "Predicted_Volume": 14880.361256043763,
      "Lower_Threshold": 6403.695171996251,
      "Upper_Threshold": 23357.027340091277,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-07",
      "Volume": 38524,
      "Value_M_USD": 75.96,
      "Predicted_Volume": 37639.351997607155,
      "Lower_Threshold": 29162.685913559642,
      "Upper_Threshold": 46116.01808165466,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-08",
      "Volume": 39618,
      "Value_M_USD": 73.16,
      "Predicted_Volume": 38641.908693554156,
      "Lower_Threshold": 30165.242609506644,
      "Upper_Threshold": 47118.574777601665,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-09",
      "Volume": 37147,
      "Value_M_USD": 73.69,
      "Predicted_Volume": 38985.31556767147,
      "Lower_Threshold": 30508.649483623954,
      "Upper_Threshold": 47461.981651718976,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-10",
      "Volume": 37698,
      "Value_M_USD": 71.91,
      "Predicted_Volume": 37801.201038527455,
      "Lower_Threshold": 29324.534954479943,
      "Upper_Threshold": 46277.86712257497,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-11",
      "Volume": 36334,
      "Value_M_USD": 77.72,
      "Predicted_Volume": 33609.03378572019,
      "Lower_Threshold": 25132.367701672676,
      "Upper_Threshold": 42085.699869767705,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-12",
      "Volume": 16136,
      "Value_M_USD": 30.07,
      "Predicted_Volume": 15925.835815202809,
      "Lower_Threshold": 7449.169731155296,
      "Upper_Threshold": 24402.50189925032,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-13",
      "Volume": 14459,
      "Value_M_USD": 27.669999999999998,
      "Predicted_Volume": 14343.586238157339,
      "Lower_Threshold": 5866.920154109826,
      "Upper_Threshold": 22820.25232220485,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-14",
      "Volume": 39323,
      "Value_M_USD": 75.39,
      "Predicted_Volume": 38023.38207735069,
      "Lower_Threshold": 29546.715993303176,
      "Upper_Threshold": 46500.0481613982,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-15",
      "Volume": 36782,
      "Value_M_USD": 75.34,
      "Predicted_Volume": 38620.74846457891,
      "Lower_Threshold": 30144.082380531396,
      "Upper_Threshold": 47097.41454862642,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-16",
      "Volume": 38729,
      "Value_M_USD": 73.35,
      "Predicted_Volume": 37769.6354885674,
      "Lower_Threshold": 29292.96940451989,
      "Upper_Threshold": 46246.30157261492,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-17",
      "Volume": 39240,
      "Value_M_USD": 70.44,
      "Predicted_Volume": 36892.08247974064,
      "Lower_Threshold": 28415.416395693126,
      "Upper_Threshold": 45368.74856378815,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-18",
      "Volume": 38625,
      "Value_M_USD": 73.16,
      "Predicted_Volume": 34833.422995908724,
      "Lower_Threshold": 26356.756911861212,
      "Upper_Threshold": 43310.08907995623,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-19",
      "Volume": 15001,
      "Value_M_USD": 28.64,
      "Predicted_Volume": 17405.791789692066,
      "Lower_Threshold": 8929.125705644554,
      "Upper_Threshold": 25882.45787373958,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-20",
      "Volume": 15600,
      "Value_M_USD": 28.41,
      "Predicted_Volume": 14054.248573569974,
      "Lower_Threshold": 5577.582489522461,
      "Upper_Threshold": 22530.914657617486,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-21",
      "Volume": 37861,
      "Value_M_USD": 71.92999999999999,
      "Predicted_Volume": 38468.09326284783,
      "Lower_Threshold": 29991.42717880032,
      "Upper_Threshold": 46944.75934689534,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-22",
      "Volume": 39010,
      "Value_M_USD": 67.51,
      "Predicted_Volume": 36323.332972842305,
      "Lower_Threshold": 27846.666888794793,
      "Upper_Threshold": 44799.99905688982,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-23",
      "Volume": 39491,
      "Value_M_USD": 74.52,
      "Predicted_Volume": 38671.17412392512,
      "Lower_Threshold": 30194.508039877608,
      "Upper_Threshold": 47147.84020797264,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-24",
      "Volume": 39963,
      "Value_M_USD": 73.11,
      "Predicted_Volume": 38071.259277888275,
      "Lower_Threshold": 29594.593193840763,
      "Upper_Threshold": 46547.92536193579,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-25",
      "Volume": 37278,
      "Value_M_USD": 69.06,
      "Predicted_Volume": 36508.225427620375,
      "Lower_Threshold": 28031.559343572862,
      "Upper_Threshold": 44984.89151166788,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-26",
      "Volume": 14213,
      "Value_M_USD": 28.23,
      "Predicted_Volume": 16386.631804588396,
      "Lower_Threshold": 7909.965720540884,
      "Upper_Threshold": 24863.29788863591,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-27",
      "Volume": 15472,
      "Value_M_USD": 30.49,
      "Predicted_Volume": 14669.08514605476,
      "Lower_Threshold": 6192.419062007248,
      "Upper_Threshold": 23145.751230102273,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-28",
      "Volume": 37488,
      "Value_M_USD": 70.51,
      "Predicted_Volume": 37202.990216041486,
      "Lower_Threshold": 28726.324131993973,
      "Upper_Threshold": 45679.656300089,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-29",
      "Volume": 38833,
      "Value_M_USD": 74.44,
      "Predicted_Volume": 38035.37849409853,
      "Lower_Threshold": 29558.712410051015,
      "Upper_Threshold": 46512.044578146044,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-30",
      "Volume": 36270,
      "Value_M_USD": 73.71,
      "Predicted_Volume": 39362.20791260146,
      "Lower_Threshold": 30885.541828553945,
      "Upper_Threshold": 47838.87399664897,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-07-31",
      "Volume": 36954,
      "Value_M_USD": 73.08,
      "Predicted_Volume": 38780.24682369929,
      "Lower_Threshold": 30303.58073965178,
      "Upper_Threshold": 47256.91290774681,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-01",
      "Volume": 37176,
      "Value_M_USD": 73.37,
      "Predicted_Volume": 35400.52122405447,
      "Lower_Threshold": 26923.85514000696,
      "Upper_Threshold": 43877.18730810199,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-02",
      "Volume": 17934,
      "Value_M_USD": 28.41,
      "Predicted_Volume": 15813.559523602991,
      "Lower_Threshold": 7336.893439555479,
      "Upper_Threshold": 24290.225607650504,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-03",
      "Volume": 15311,
      "Value_M_USD": 30.93,
      "Predicted_Volume": 14596.674117552135,
      "Lower_Threshold": 6120.008033504622,
      "Upper_Threshold": 23073.340201599647,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-04",
      "Volume": 40118,
      "Value_M_USD": 68.92999999999999,
      "Predicted_Volume": 37123.70310454843,
      "Lower_Threshold": 28647.03702050092,
      "Upper_Threshold": 45600.36918859594,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-05",
      "Volume": 38499,
      "Value_M_USD": 66.44,
      "Predicted_Volume": 37762.408679932545,
      "Lower_Threshold": 29285.742595885033,
      "Upper_Threshold": 46239.074763980054,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-06",
      "Volume": 38614,
      "Value_M_USD": 74.98,
      "Predicted_Volume": 36872.96868513245,
      "Lower_Threshold": 28396.30260108494,
      "Upper_Threshold": 45349.63476917996,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-07",
      "Volume": 38546,
      "Value_M_USD": 75.44,
      "Predicted_Volume": 36081.87174785544,
      "Lower_Threshold": 27605.205663807927,
      "Upper_Threshold": 44558.537831902955,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-08",
      "Volume": 39113,
      "Value_M_USD": 70.9,
      "Predicted_Volume": 35092.5396342389,
      "Lower_Threshold": 26615.873550191387,
      "Upper_Threshold": 43569.20571828641,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-09",
      "Volume": 14545,
      "Value_M_USD": 30.05,
      "Predicted_Volume": 18444.417551505114,
      "Lower_Threshold": 9967.751467457601,
      "Upper_Threshold": 26921.083635552626,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-10",
      "Volume": 14925,
      "Value_M_USD": 28.18,
      "Predicted_Volume": 14623.255118938718,
      "Lower_Threshold": 6146.589034891205,
      "Upper_Threshold": 23099.921202986232,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-11",
      "Volume": 40898,
      "Value_M_USD": 77.21000000000001,
      "Predicted_Volume": 39057.59040877781,
      "Lower_Threshold": 30580.9243247303,
      "Upper_Threshold": 47534.25649282533,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-12",
      "Volume": 40643,
      "Value_M_USD": 77.31,
      "Predicted_Volume": 37701.15721400169,
      "Lower_Threshold": 29224.491129954175,
      "Upper_Threshold": 46177.8232980492,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-13",
      "Volume": 38199,
      "Value_M_USD": 70.3,
      "Predicted_Volume": 38942.52615225433,
      "Lower_Threshold": 30465.860068206817,
      "Upper_Threshold": 47419.19223630184,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-14",
      "Volume": 40709,
      "Value_M_USD": 75.21,
      "Predicted_Volume": 37675.731436329246,
      "Lower_Threshold": 29199.065352281734,
      "Upper_Threshold": 46152.39752037676,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-15",
      "Volume": 38858,
      "Value_M_USD": 72.11,
      "Predicted_Volume": 36820.87351690353,
      "Lower_Threshold": 28344.207432856016,
      "Upper_Threshold": 45297.539600951044,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-16",
      "Volume": 15803,
      "Value_M_USD": 29.39,
      "Predicted_Volume": 16113.191486532582,
      "Lower_Threshold": 7636.525402485069,
      "Upper_Threshold": 24589.857570580094,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-17",
      "Volume": 15899,
      "Value_M_USD": 28.11,
      "Predicted_Volume": 14090.783823862948,
      "Lower_Threshold": 5614.117739815436,
      "Upper_Threshold": 22567.44990791046,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-18",
      "Volume": 37049,
      "Value_M_USD": 70.17,
      "Predicted_Volume": 39461.60438413253,
      "Lower_Threshold": 30984.938300085018,
      "Upper_Threshold": 47938.27046818004,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-19",
      "Volume": 39654,
      "Value_M_USD": 67.02,
      "Predicted_Volume": 39246.591772985485,
      "Lower_Threshold": 30769.925688937972,
      "Upper_Threshold": 47723.25785703299,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-20",
      "Volume": 40514,
      "Value_M_USD": 67.14,
      "Predicted_Volume": 38220.50084664676,
      "Lower_Threshold": 29743.83476259925,
      "Upper_Threshold": 46697.16693069428,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-21",
      "Volume": 38629,
      "Value_M_USD": 67.9,
      "Predicted_Volume": 39307.99936521142,
      "Lower_Threshold": 30831.33328116391,
      "Upper_Threshold": 47784.66544925893,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-22",
      "Volume": 40280,
      "Value_M_USD": 77.08,
      "Predicted_Volume": 36873.15182777132,
      "Lower_Threshold": 28396.485743723806,
      "Upper_Threshold": 45349.81791181883,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-23",
      "Volume": 14804,
      "Value_M_USD": 29.589999999999996,
      "Predicted_Volume": 17062.01754412475,
      "Lower_Threshold": 8585.351460077236,
      "Upper_Threshold": 25538.68362817226,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-24",
      "Volume": 16269,
      "Value_M_USD": 30.24,
      "Predicted_Volume": 15256.091380415895,
      "Lower_Threshold": 6779.425296368383,
      "Upper_Threshold": 23732.757464463408,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-25",
      "Volume": 37400,
      "Value_M_USD": 68.61,
      "Predicted_Volume": 36635.121993795845,
      "Lower_Threshold": 28158.455909748332,
      "Upper_Threshold": 45111.78807784336,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-26",
      "Volume": 41307,
      "Value_M_USD": 75.32000000000001,
      "Predicted_Volume": 38595.108771543266,
      "Lower_Threshold": 30118.442687495753,
      "Upper_Threshold": 47071.774855590775,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-27",
      "Volume": 36040,
      "Value_M_USD": 74.84,
      "Predicted_Volume": 40198.883046456634,
      "Lower_Threshold": 31722.216962409122,
      "Upper_Threshold": 48675.54913050415,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-28",
      "Volume": 38281,
      "Value_M_USD": 73.89,
      "Predicted_Volume": 37899.51817662972,
      "Lower_Threshold": 29422.852092582205,
      "Upper_Threshold": 46376.184260677226,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-29",
      "Volume": 37543,
      "Value_M_USD": 73.82,
      "Predicted_Volume": 37749.071997128805,
      "Lower_Threshold": 29272.405913081293,
      "Upper_Threshold": 46225.738081176314,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-30",
      "Volume": 15941,
      "Value_M_USD": 30.299999999999997,
      "Predicted_Volume": 16423.360070748815,
      "Lower_Threshold": 7946.6939867013025,
      "Upper_Threshold": 24900.026154796327,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-08-31",
      "Volume": 14739,
      "Value_M_USD": 7.2,
      "Predicted_Volume": 15443.643845733046,
      "Lower_Threshold": 6966.977761685534,
      "Upper_Threshold": 23920.30992978056,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-01",
      "Volume": 40048,
      "Value_M_USD": 71.55,
      "Predicted_Volume": 37229.11281162024,
      "Lower_Threshold": 28752.446727572726,
      "Upper_Threshold": 45705.778895667754,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-02",
      "Volume": 39284,
      "Value_M_USD": 69.81,
      "Predicted_Volume": 40076.54549172192,
      "Lower_Threshold": 31599.879407674405,
      "Upper_Threshold": 48553.21157576943,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-03",
      "Volume": 39665,
      "Value_M_USD": 73.33,
      "Predicted_Volume": 37144.70898227756,
      "Lower_Threshold": 28668.042898230047,
      "Upper_Threshold": 45621.37506632507,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-04",
      "Volume": 41122,
      "Value_M_USD": 71.13,
      "Predicted_Volume": 37638.049797282554,
      "Lower_Threshold": 29161.38371323504,
      "Upper_Threshold": 46114.71588133006,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-05",
      "Volume": 37012,
      "Value_M_USD": 79.27,
      "Predicted_Volume": 35923.240317009375,
      "Lower_Threshold": 27446.574232961862,
      "Upper_Threshold": 44399.90640105688,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-06",
      "Volume": 15204,
      "Value_M_USD": 29.11,
      "Predicted_Volume": 17428.323662310915,
      "Lower_Threshold": 8951.657578263403,
      "Upper_Threshold": 25904.989746358428,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-07",
      "Volume": 16082,
      "Value_M_USD": 30.64,
      "Predicted_Volume": 14176.646804955475,
      "Lower_Threshold": 5699.980720907963,
      "Upper_Threshold": 22653.312889002988,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-08",
      "Volume": 37806,
      "Value_M_USD": 78.35000000000001,
      "Predicted_Volume": 39120.2019158729,
      "Lower_Threshold": 30643.53583182539,
      "Upper_Threshold": 47596.86799992042,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-09",
      "Volume": 39481,
      "Value_M_USD": 71.38,
      "Predicted_Volume": 38444.14607488772,
      "Lower_Threshold": 29967.47999084021,
      "Upper_Threshold": 46920.81215893524,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-10",
      "Volume": 37107,
      "Value_M_USD": 75.14,
      "Predicted_Volume": 39758.68168103935,
      "Lower_Threshold": 31282.015596991838,
      "Upper_Threshold": 48235.34776508686,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-11",
      "Volume": 37954,
      "Value_M_USD": 77.71,
      "Predicted_Volume": 39982.45538200071,
      "Lower_Threshold": 31505.7892979532,
      "Upper_Threshold": 48459.12146604822,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-12",
      "Volume": 39987,
      "Value_M_USD": 74.21,
      "Predicted_Volume": 35499.584782033315,
      "Lower_Threshold": 27022.918697985802,
      "Upper_Threshold": 43976.25086608082,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-13",
      "Volume": 16185,
      "Value_M_USD": 30.63,
      "Predicted_Volume": 16895.130797694907,
      "Lower_Threshold": 8418.464713647394,
      "Upper_Threshold": 25371.79688174242,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-14",
      "Volume": 15850,
      "Value_M_USD": 29.63,
      "Predicted_Volume": 15621.631324883974,
      "Lower_Threshold": 7144.965240836462,
      "Upper_Threshold": 24098.29740893149,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-15",
      "Volume": 36406,
      "Value_M_USD": 78.56,
      "Predicted_Volume": 37601.78352084101,
      "Lower_Threshold": 29125.1174367935,
      "Upper_Threshold": 46078.44960488852,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-16",
      "Volume": 40321,
      "Value_M_USD": 72.89999999999999,
      "Predicted_Volume": 38777.33750299944,
      "Lower_Threshold": 30300.67141895193,
      "Upper_Threshold": 47254.00358704696,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-17",
      "Volume": 37028,
      "Value_M_USD": 73.49,
      "Predicted_Volume": 37752.494747232144,
      "Lower_Threshold": 29275.82866318463,
      "Upper_Threshold": 46229.16083127966,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-18",
      "Volume": 38576,
      "Value_M_USD": 73.62,
      "Predicted_Volume": 37549.04391380673,
      "Lower_Threshold": 29072.377829759218,
      "Upper_Threshold": 46025.70999785424,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-19",
      "Volume": 41005,
      "Value_M_USD": 70.63,
      "Predicted_Volume": 37820.067741855644,
      "Lower_Threshold": 29343.401657808132,
      "Upper_Threshold": 46296.73382590315,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-20",
      "Volume": 15638,
      "Value_M_USD": 28.33,
      "Predicted_Volume": 17769.14162982592,
      "Lower_Threshold": 9292.475545778409,
      "Upper_Threshold": 26245.807713873433,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-21",
      "Volume": 16330,
      "Value_M_USD": 26.889999999999997,
      "Predicted_Volume": 15645.356832182713,
      "Lower_Threshold": 7168.690748135201,
      "Upper_Threshold": 24122.022916230228,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-22",
      "Volume": 39880,
      "Value_M_USD": 75.08,
      "Predicted_Volume": 36507.74640210448,
      "Lower_Threshold": 28031.080318056967,
      "Upper_Threshold": 44984.412486151996,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-23",
      "Volume": 38874,
      "Value_M_USD": 72.78,
      "Predicted_Volume": 39412.87870331091,
      "Lower_Threshold": 30936.2126192634,
      "Upper_Threshold": 47889.54478735842,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-24",
      "Volume": 39506,
      "Value_M_USD": 74.33,
      "Predicted_Volume": 37806.354749475904,
      "Lower_Threshold": 29329.68866542839,
      "Upper_Threshold": 46283.02083352342,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-25",
      "Volume": 40106,
      "Value_M_USD": 68.45,
      "Predicted_Volume": 37781.758690768795,
      "Lower_Threshold": 29305.092606721282,
      "Upper_Threshold": 46258.4247748163,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-26",
      "Volume": 34581,
      "Value_M_USD": 72.55,
      "Predicted_Volume": 38652.17952076362,
      "Lower_Threshold": 30175.513436716104,
      "Upper_Threshold": 47128.845604811126,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-27",
      "Volume": 15406,
      "Value_M_USD": 28.3,
      "Predicted_Volume": 17243.488464836522,
      "Lower_Threshold": 8766.82238078901,
      "Upper_Threshold": 25720.154548884035,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-28",
      "Volume": 15019,
      "Value_M_USD": 27.48,
      "Predicted_Volume": 15443.874773723419,
      "Lower_Threshold": 6967.2086896759065,
      "Upper_Threshold": 23920.54085777093,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-29",
      "Volume": 39962,
      "Value_M_USD": 76.42,
      "Predicted_Volume": 39413.12706883511,
      "Lower_Threshold": 30936.460984787594,
      "Upper_Threshold": 47889.793152882616,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-09-30",
      "Volume": 37334,
      "Value_M_USD": 73.31,
      "Predicted_Volume": 38466.3295603512,
      "Lower_Threshold": 29989.66347630369,
      "Upper_Threshold": 46942.99564439872,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-01",
      "Volume": 38843,
      "Value_M_USD": 73.44,
      "Predicted_Volume": 40059.566512685815,
      "Lower_Threshold": 31582.900428638302,
      "Upper_Threshold": 48536.23259673333,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-02",
      "Volume": 39913,
      "Value_M_USD": 75.32000000000001,
      "Predicted_Volume": 39285.89285717042,
      "Lower_Threshold": 30809.226773122904,
      "Upper_Threshold": 47762.558941217925,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-03",
      "Volume": 39343,
      "Value_M_USD": 72.1,
      "Predicted_Volume": 33915.307576202504,
      "Lower_Threshold": 25438.64149215499,
      "Upper_Threshold": 42391.97366025002,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-04",
      "Volume": 14190,
      "Value_M_USD": 29.91,
      "Predicted_Volume": 17251.958130632207,
      "Lower_Threshold": 8775.292046584695,
      "Upper_Threshold": 25728.62421467972,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-05",
      "Volume": 15054,
      "Value_M_USD": 27.509999999999998,
      "Predicted_Volume": 14890.733750700028,
      "Lower_Threshold": 6414.067666652516,
      "Upper_Threshold": 23367.399834747543,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-06",
      "Volume": 37965,
      "Value_M_USD": 73.18,
      "Predicted_Volume": 39358.551846808536,
      "Lower_Threshold": 30881.885762761023,
      "Upper_Threshold": 47835.217930856044,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-07",
      "Volume": 36785,
      "Value_M_USD": 71.73,
      "Predicted_Volume": 37203.38305148969,
      "Lower_Threshold": 28726.71696744218,
      "Upper_Threshold": 45680.04913553721,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-08",
      "Volume": 39803,
      "Value_M_USD": 74.1,
      "Predicted_Volume": 39355.32623156025,
      "Lower_Threshold": 30878.660147512735,
      "Upper_Threshold": 47831.99231560776,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-09",
      "Volume": 40488,
      "Value_M_USD": 75.07,
      "Predicted_Volume": 39169.75767760746,
      "Lower_Threshold": 30693.091593559944,
      "Upper_Threshold": 47646.423761654965,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-10",
      "Volume": 17823,
      "Value_M_USD": 32.07,
      "Predicted_Volume": 37957.91691471476,
      "Lower_Threshold": 29481.25083066725,
      "Upper_Threshold": 46434.58299876227,
      "Anomaly": -1,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-11",
      "Volume": 6716,
      "Value_M_USD": 12.28,
      "Predicted_Volume": 17070.020509251615,
      "Lower_Threshold": 8593.354425204103,
      "Upper_Threshold": 25546.686593299128,
      "Anomaly": -1,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-12",
      "Volume": 7202,
      "Value_M_USD": 12.52,
      "Predicted_Volume": 14878.618382900257,
      "Lower_Threshold": 6401.952298852744,
      "Upper_Threshold": 23355.28446694777,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-13",
      "Volume": 17458,
      "Value_M_USD": 32.88,
      "Predicted_Volume": 39736.01592940302,
      "Lower_Threshold": 31259.34984535551,
      "Upper_Threshold": 48212.68201345054,
      "Anomaly": -1,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-14",
      "Volume": 38736,
      "Value_M_USD": 73.59,
      "Predicted_Volume": 39166.408985659735,
      "Lower_Threshold": 30689.742901612222,
      "Upper_Threshold": 47643.07506970725,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-15",
      "Volume": 40904,
      "Value_M_USD": 72.7,
      "Predicted_Volume": 42217.878553057955,
      "Lower_Threshold": 33741.21246901044,
      "Upper_Threshold": 50694.54463710547,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-16",
      "Volume": 39838,
      "Value_M_USD": 71.36,
      "Predicted_Volume": 43647.91917359722,
      "Lower_Threshold": 35171.253089549704,
      "Upper_Threshold": 52124.585257644736,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-17",
      "Volume": 39042,
      "Value_M_USD": 69.73,
      "Predicted_Volume": 24472.521679255842,
      "Lower_Threshold": 15995.85559520833,
      "Upper_Threshold": 32949.18776330336,
      "Anomaly": 1,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-18",
      "Volume": 14695,
      "Value_M_USD": 28.52,
      "Predicted_Volume": 13225.49320634138,
      "Lower_Threshold": 4748.827122293867,
      "Upper_Threshold": 21702.159290388892,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-19",
      "Volume": 15274,
      "Value_M_USD": 27.75,
      "Predicted_Volume": 10743.684580953148,
      "Lower_Threshold": 2267.0184969056354,
      "Upper_Threshold": 19220.35066500066,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-20",
      "Volume": 38825,
      "Value_M_USD": 75.31,
      "Predicted_Volume": 22697.8111510446,
      "Lower_Threshold": 14221.145066997087,
      "Upper_Threshold": 31174.477235092112,
      "Anomaly": 1,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-21",
      "Volume": 37548,
      "Value_M_USD": 64.1,
      "Predicted_Volume": 38354.925422639484,
      "Lower_Threshold": 29878.25933859197,
      "Upper_Threshold": 46831.59150668699,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-22",
      "Volume": 38943,
      "Value_M_USD": 69.41,
      "Predicted_Volume": 41125.16931128412,
      "Lower_Threshold": 32648.503227236604,
      "Upper_Threshold": 49601.835395331625,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-23",
      "Volume": 38858,
      "Value_M_USD": 74.72,
      "Predicted_Volume": 39163.700836774166,
      "Lower_Threshold": 30687.034752726653,
      "Upper_Threshold": 47640.366920821674,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-24",
      "Volume": 39325,
      "Value_M_USD": 76.73,
      "Predicted_Volume": 37483.88010423356,
      "Lower_Threshold": 29007.21402018605,
      "Upper_Threshold": 45960.54618828108,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-25",
      "Volume": 16277,
      "Value_M_USD": 28.92,
      "Predicted_Volume": 16791.36058233277,
      "Lower_Threshold": 8314.694498285258,
      "Upper_Threshold": 25268.026666380283,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-26",
      "Volume": 16761,
      "Value_M_USD": 28.14,
      "Predicted_Volume": 15106.767921278186,
      "Lower_Threshold": 6630.1018372306735,
      "Upper_Threshold": 23583.434005325696,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-27",
      "Volume": 38343,
      "Value_M_USD": 68.69,
      "Predicted_Volume": 38486.38057628489,
      "Lower_Threshold": 30009.71449223738,
      "Upper_Threshold": 46963.0466603324,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-28",
      "Volume": 38292,
      "Value_M_USD": 79.17,
      "Predicted_Volume": 37277.176251786994,
      "Lower_Threshold": 28800.51016773948,
      "Upper_Threshold": 45753.8423358345,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-29",
      "Volume": 40294,
      "Value_M_USD": 71.69,
      "Predicted_Volume": 39213.94915553181,
      "Lower_Threshold": 30737.283071484297,
      "Upper_Threshold": 47690.61523957932,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-30",
      "Volume": 39590,
      "Value_M_USD": 66.38,
      "Predicted_Volume": 38067.761895134274,
      "Lower_Threshold": 29591.09581108676,
      "Upper_Threshold": 46544.42797918178,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-10-31",
      "Volume": 40167,
      "Value_M_USD": 74.48,
      "Predicted_Volume": 37458.35813042856,
      "Lower_Threshold": 28981.69204638105,
      "Upper_Threshold": 45935.02421447607,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-01",
      "Volume": 16553,
      "Value_M_USD": 29.220000000000002,
      "Predicted_Volume": 17720.12638065148,
      "Lower_Threshold": 9243.460296603967,
      "Upper_Threshold": 26196.792464698992,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-02",
      "Volume": 15473,
      "Value_M_USD": 28.229999999999997,
      "Predicted_Volume": 16076.066629025941,
      "Lower_Threshold": 7599.400544978429,
      "Upper_Threshold": 24552.732713073456,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-03",
      "Volume": 39855,
      "Value_M_USD": 55.055,
      "Predicted_Volume": 38041.36878720601,
      "Lower_Threshold": 29564.7027031585,
      "Upper_Threshold": 46518.03487125352,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-04",
      "Volume": 41703,
      "Value_M_USD": 71.53999999999999,
      "Predicted_Volume": 37719.056729898686,
      "Lower_Threshold": 29242.390645851174,
      "Upper_Threshold": 46195.722813946195,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-05",
      "Volume": 37750,
      "Value_M_USD": 73.82000000000001,
      "Predicted_Volume": 40374.12025416708,
      "Lower_Threshold": 31897.454170119567,
      "Upper_Threshold": 48850.78633821459,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-06",
      "Volume": 38088,
      "Value_M_USD": 70.84,
      "Predicted_Volume": 38818.770989765166,
      "Lower_Threshold": 30342.104905717653,
      "Upper_Threshold": 47295.437073812674,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-07",
      "Volume": 37434,
      "Value_M_USD": 75.16,
      "Predicted_Volume": 37893.01585473219,
      "Lower_Threshold": 29416.34977068468,
      "Upper_Threshold": 46369.6819387797,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-08",
      "Volume": 15851,
      "Value_M_USD": 28.48,
      "Predicted_Volume": 17902.834098800857,
      "Lower_Threshold": 9426.168014753344,
      "Upper_Threshold": 26379.50018284837,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-09",
      "Volume": 15532,
      "Value_M_USD": 28.169999999999998,
      "Predicted_Volume": 15067.75374025384,
      "Lower_Threshold": 6591.087656206328,
      "Upper_Threshold": 23544.419824301352,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-10",
      "Volume": 40622,
      "Value_M_USD": 70.72,
      "Predicted_Volume": 39357.77047158217,
      "Lower_Threshold": 30881.104387534655,
      "Upper_Threshold": 47834.43655562968,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-11",
      "Volume": 40580,
      "Value_M_USD": 64.22,
      "Predicted_Volume": 40606.48681049368,
      "Lower_Threshold": 32129.82072644617,
      "Upper_Threshold": 49083.1528945412,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-12",
      "Volume": 37237,
      "Value_M_USD": 76.06,
      "Predicted_Volume": 38620.90383709913,
      "Lower_Threshold": 30144.23775305162,
      "Upper_Threshold": 47097.56992114664,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-13",
      "Volume": 38891,
      "Value_M_USD": 73.81,
      "Predicted_Volume": 37672.33947431505,
      "Lower_Threshold": 29195.673390267537,
      "Upper_Threshold": 46149.005558362565,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-14",
      "Volume": 40043,
      "Value_M_USD": 73.11,
      "Predicted_Volume": 35774.45718796855,
      "Lower_Threshold": 27297.79110392104,
      "Upper_Threshold": 44251.12327201606,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-15",
      "Volume": 16579,
      "Value_M_USD": 27.71,
      "Predicted_Volume": 17396.773057639275,
      "Lower_Threshold": 8920.106973591763,
      "Upper_Threshold": 25873.439141686787,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-16",
      "Volume": 16742,
      "Value_M_USD": 26.689999999999998,
      "Predicted_Volume": 15120.628845761057,
      "Lower_Threshold": 6643.962761713545,
      "Upper_Threshold": 23597.29492980857,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-17",
      "Volume": 37993,
      "Value_M_USD": 68.37,
      "Predicted_Volume": 39714.441687336104,
      "Lower_Threshold": 31237.77560328859,
      "Upper_Threshold": 48191.10777138361,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-18",
      "Volume": 39902,
      "Value_M_USD": 69.36,
      "Predicted_Volume": 39541.33567213871,
      "Lower_Threshold": 31064.669588091198,
      "Upper_Threshold": 48018.00175618622,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-19",
      "Volume": 38633,
      "Value_M_USD": 75.05,
      "Predicted_Volume": 37769.69430730379,
      "Lower_Threshold": 29293.02822325628,
      "Upper_Threshold": 46246.36039135131,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-20",
      "Volume": 41117,
      "Value_M_USD": 74.79,
      "Predicted_Volume": 38050.8833450434,
      "Lower_Threshold": 29574.21726099589,
      "Upper_Threshold": 46527.54942909091,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-21",
      "Volume": 40519,
      "Value_M_USD": 68.11,
      "Predicted_Volume": 37771.46742660414,
      "Lower_Threshold": 29294.801342556628,
      "Upper_Threshold": 46248.13351065165,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-22",
      "Volume": 15819,
      "Value_M_USD": 32.62,
      "Predicted_Volume": 17972.006330500684,
      "Lower_Threshold": 9495.340246453172,
      "Upper_Threshold": 26448.672414548197,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-23",
      "Volume": 14894,
      "Value_M_USD": 27.32,
      "Predicted_Volume": 16023.585252200779,
      "Lower_Threshold": 7546.919168153267,
      "Upper_Threshold": 24500.251336248293,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-24",
      "Volume": 37431,
      "Value_M_USD": 68.6,
      "Predicted_Volume": 37770.183491138676,
      "Lower_Threshold": 29293.517407091163,
      "Upper_Threshold": 46246.84957518619,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-25",
      "Volume": 41770,
      "Value_M_USD": 73.1,
      "Predicted_Volume": 39041.40051853232,
      "Lower_Threshold": 30564.734434484806,
      "Upper_Threshold": 47518.06660257983,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-26",
      "Volume": 28603,
      "Value_M_USD": 65.12,
      "Predicted_Volume": 39066.5701696214,
      "Lower_Threshold": 30589.90408557389,
      "Upper_Threshold": 47543.23625366892,
      "Anomaly": -1,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-27",
      "Volume": 36723,
      "Value_M_USD": 76.35000000000001,
      "Predicted_Volume": 40348.05824999747,
      "Lower_Threshold": 31871.392165949957,
      "Upper_Threshold": 48824.72433404498,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-28",
      "Volume": 38978,
      "Value_M_USD": 75.50999999999999,
      "Predicted_Volume": 38054.80137501001,
      "Lower_Threshold": 29578.135290962495,
      "Upper_Threshold": 46531.467459057516,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-29",
      "Volume": 16392,
      "Value_M_USD": 31.759999999999998,
      "Predicted_Volume": 17953.12848767703,
      "Lower_Threshold": 9476.462403629517,
      "Upper_Threshold": 26429.794571724542,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-11-30",
      "Volume": 15180,
      "Value_M_USD": 28.4,
      "Predicted_Volume": 15342.006405075032,
      "Lower_Threshold": 6865.340321027519,
      "Upper_Threshold": 23818.672489122546,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-01",
      "Volume": 39483,
      "Value_M_USD": 73.39,
      "Predicted_Volume": 37980.21809308477,
      "Lower_Threshold": 29503.552009037256,
      "Upper_Threshold": 46456.88417713228,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-02",
      "Volume": 40526,
      "Value_M_USD": 72.1,
      "Predicted_Volume": 41154.33597330056,
      "Lower_Threshold": 32677.66988925305,
      "Upper_Threshold": 49631.00205734807,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-03",
      "Volume": 37939,
      "Value_M_USD": 76.42999999999999,
      "Predicted_Volume": 31731.32470456107,
      "Lower_Threshold": 23254.658620513557,
      "Upper_Threshold": 40207.990788608586,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-04",
      "Volume": 38501,
      "Value_M_USD": 75.8,
      "Predicted_Volume": 36673.60113583131,
      "Lower_Threshold": 28196.9350517838,
      "Upper_Threshold": 45150.26721987882,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-05",
      "Volume": 37959,
      "Value_M_USD": 75.13,
      "Predicted_Volume": 37090.78689280802,
      "Lower_Threshold": 28614.12080876051,
      "Upper_Threshold": 45567.45297685554,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-06",
      "Volume": 15624,
      "Value_M_USD": 27.43,
      "Predicted_Volume": 17884.13587634934,
      "Lower_Threshold": 9407.469792301828,
      "Upper_Threshold": 26360.801960396853,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-07",
      "Volume": 15247,
      "Value_M_USD": 28.700000000000003,
      "Predicted_Volume": 14929.325333475152,
      "Lower_Threshold": 6452.659249427639,
      "Upper_Threshold": 23405.991417522666,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-08",
      "Volume": 40151,
      "Value_M_USD": 75.02000000000001,
      "Predicted_Volume": 39076.75185153909,
      "Lower_Threshold": 30600.08576749158,
      "Upper_Threshold": 47553.41793558661,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-09",
      "Volume": 40679,
      "Value_M_USD": 75.78,
      "Predicted_Volume": 39837.37290336186,
      "Lower_Threshold": 31360.706819314346,
      "Upper_Threshold": 48314.03898740937,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-10",
      "Volume": 39394,
      "Value_M_USD": 75.50999999999999,
      "Predicted_Volume": 38924.06808775216,
      "Lower_Threshold": 30447.402003704647,
      "Upper_Threshold": 47400.734171799675,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-11",
      "Volume": 38345,
      "Value_M_USD": 78.19,
      "Predicted_Volume": 38207.287730742704,
      "Lower_Threshold": 29730.621646695192,
      "Upper_Threshold": 46683.95381479022,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-12",
      "Volume": 40534,
      "Value_M_USD": 70.77,
      "Predicted_Volume": 36518.936888247845,
      "Lower_Threshold": 28042.270804200332,
      "Upper_Threshold": 44995.60297229535,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-13",
      "Volume": 15013,
      "Value_M_USD": 27.88,
      "Predicted_Volume": 17335.95218659896,
      "Lower_Threshold": 8859.286102551447,
      "Upper_Threshold": 25812.61827064647,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-14",
      "Volume": 15716,
      "Value_M_USD": 28.99,
      "Predicted_Volume": 15157.034163964436,
      "Lower_Threshold": 6680.368079916923,
      "Upper_Threshold": 23633.700248011948,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-15",
      "Volume": 38383,
      "Value_M_USD": 73.53999999999999,
      "Predicted_Volume": 39515.065789855566,
      "Lower_Threshold": 31038.399705808053,
      "Upper_Threshold": 47991.731873903074,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-16",
      "Volume": 38410,
      "Value_M_USD": 71.53,
      "Predicted_Volume": 39878.85493974163,
      "Lower_Threshold": 31402.188855694116,
      "Upper_Threshold": 48355.521023789144,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-17",
      "Volume": 35849,
      "Value_M_USD": 79.6,
      "Predicted_Volume": 39875.32664049383,
      "Lower_Threshold": 31398.66055644632,
      "Upper_Threshold": 48351.99272454134,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-18",
      "Volume": 40442,
      "Value_M_USD": 75.2,
      "Predicted_Volume": 37971.95763568902,
      "Lower_Threshold": 29495.291551641505,
      "Upper_Threshold": 46448.623719736526,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-19",
      "Volume": 40653,
      "Value_M_USD": 77.32,
      "Predicted_Volume": 38495.437160109694,
      "Lower_Threshold": 30018.77107606218,
      "Upper_Threshold": 46972.1032441572,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-20",
      "Volume": 15568,
      "Value_M_USD": 31.31,
      "Predicted_Volume": 17278.243764613773,
      "Lower_Threshold": 8801.57768056626,
      "Upper_Threshold": 25754.909848661286,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-21",
      "Volume": 14962,
      "Value_M_USD": 31.84,
      "Predicted_Volume": 15690.192929294622,
      "Lower_Threshold": 7213.52684524711,
      "Upper_Threshold": 24166.859013342135,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-22",
      "Volume": 37432,
      "Value_M_USD": 71.42999999999999,
      "Predicted_Volume": 38360.84366653446,
      "Lower_Threshold": 29884.17758248695,
      "Upper_Threshold": 46837.50975058197,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-23",
      "Volume": 40550,
      "Value_M_USD": 73.51,
      "Predicted_Volume": 38248.00435504509,
      "Lower_Threshold": 29771.338270997574,
      "Upper_Threshold": 46724.6704390926,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-24",
      "Volume": 40649,
      "Value_M_USD": 75.7,
      "Predicted_Volume": 37160.76029678593,
      "Lower_Threshold": 28684.094212738415,
      "Upper_Threshold": 45637.426380833436,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-25",
      "Volume": 39868,
      "Value_M_USD": 75.48,
      "Predicted_Volume": 39833.277871108345,
      "Lower_Threshold": 31356.611787060832,
      "Upper_Threshold": 48309.94395515586,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-26",
      "Volume": 39869,
      "Value_M_USD": 58.185,
      "Predicted_Volume": 38894.76886342492,
      "Lower_Threshold": 30418.10277937741,
      "Upper_Threshold": 47371.43494747243,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-27",
      "Volume": 16796,
      "Value_M_USD": 31.17,
      "Predicted_Volume": 17566.685057800405,
      "Lower_Threshold": 9090.018973752893,
      "Upper_Threshold": 26043.351141847917,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-28",
      "Volume": 15907,
      "Value_M_USD": 30.37,
      "Predicted_Volume": 14922.61190129472,
      "Lower_Threshold": 6445.945817247208,
      "Upper_Threshold": 23399.277985342233,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-29",
      "Volume": 37213,
      "Value_M_USD": 77.3,
      "Predicted_Volume": 37427.4750633216,
      "Lower_Threshold": 28950.80897927409,
      "Upper_Threshold": 45904.14114736911,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-30",
      "Volume": 40963,
      "Value_M_USD": 74.88,
      "Predicted_Volume": 39612.453159754376,
      "Lower_Threshold": 31135.787075706863,
      "Upper_Threshold": 48089.11924380189,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2025-12-31",
      "Volume": 39343,
      "Value_M_USD": 72.38,
      "Predicted_Volume": 40649.55513107227,
      "Lower_Threshold": 32172.88904702476,
      "Upper_Threshold": 49126.22121511979,
      "Anomaly": 0,
      "IsForecast": 0
    },
    {
      "Date": "2026-01-01",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 39218.0,
      "Lower_Threshold": 30741.0,
      "Upper_Threshold": 47694.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-02",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 37984.0,
      "Lower_Threshold": 29507.0,
      "Upper_Threshold": 46460.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-03",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 18329.0,
      "Lower_Threshold": 9852.0,
      "Upper_Threshold": 26805.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-04",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 15455.0,
      "Lower_Threshold": 6978.0,
      "Upper_Threshold": 23931.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-05",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 37396.0,
      "Lower_Threshold": 28919.0,
      "Upper_Threshold": 45872.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-06",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 39919.0,
      "Lower_Threshold": 31442.0,
      "Upper_Threshold": 48395.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-07",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 39632.0,
      "Lower_Threshold": 31155.0,
      "Upper_Threshold": 48108.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-08",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 38630.0,
      "Lower_Threshold": 30153.0,
      "Upper_Threshold": 47106.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-09",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 36486.0,
      "Lower_Threshold": 28009.0,
      "Upper_Threshold": 44962.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-10",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 19454.0,
      "Lower_Threshold": 10977.0,
      "Upper_Threshold": 27930.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-11",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 15049.0,
      "Lower_Threshold": 6572.0,
      "Upper_Threshold": 23525.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-12",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 37673.0,
      "Lower_Threshold": 29196.0,
      "Upper_Threshold": 46149.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-13",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 39095.0,
      "Lower_Threshold": 30618.0,
      "Upper_Threshold": 47571.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-14",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 39891.0,
      "Lower_Threshold": 31414.0,
      "Upper_Threshold": 48367.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-15",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 38129.0,
      "Lower_Threshold": 29652.0,
      "Upper_Threshold": 46605.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-16",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 35317.0,
      "Lower_Threshold": 26840.0,
      "Upper_Threshold": 43793.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-17",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 20288.0,
      "Lower_Threshold": 11811.0,
      "Upper_Threshold": 28764.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-18",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 14701.0,
      "Lower_Threshold": 6224.0,
      "Upper_Threshold": 23177.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-19",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 38003.0,
      "Lower_Threshold": 29526.0,
      "Upper_Threshold": 46479.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-20",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 38458.0,
      "Lower_Threshold": 29981.0,
      "Upper_Threshold": 46934.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-21",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 40141.0,
      "Lower_Threshold": 31664.0,
      "Upper_Threshold": 48617.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-22",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 37717.0,
      "Lower_Threshold": 29240.0,
      "Upper_Threshold": 46193.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-23",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 34418.0,
      "Lower_Threshold": 25941.0,
      "Upper_Threshold": 42894.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-24",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 20911.0,
      "Lower_Threshold": 12434.0,
      "Upper_Threshold": 29387.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-25",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 14411.0,
      "Lower_Threshold": 5934.0,
      "Upper_Threshold": 22887.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-26",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 38353.0,
      "Lower_Threshold": 29876.0,
      "Upper_Threshold": 46829.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-27",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 37973.0,
      "Lower_Threshold": 29496.0,
      "Upper_Threshold": 46449.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-28",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 40390.0,
      "Lower_Threshold": 31913.0,
      "Upper_Threshold": 48866.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-29",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 37387.0,
      "Lower_Threshold": 28910.0,
      "Upper_Threshold": 45863.0,
      "Anomaly": 0,
      "IsForecast": 1
    },
    {
      "Date": "2026-01-30",
      "Volume": null,
      "Value_M_USD": null,
      "Predicted_Volume": 33737.0,
      "Lower_Threshold": 25260.0,
      "Upper_Threshold": 42213.0,
      "Anomaly": 0,
      "IsForecast": 1
    }
  ],
  "summary": {
    "totalVolumeCleaned": 22320918,
    "totalValueCleaned_M": 41715.21,
    "anomalyCount": 10,
    "criticalDropCount": 6
  }
};