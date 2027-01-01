---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 761e96deb842ea481e821a90263066e2bf01dec491f92a1b7b792a559a315dbf
title: Utils
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_utils.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_utils.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec7fc657dde4f2fcaeddf7ea0c0a09c0912ef9efe962721afe994b2c9049215d
description: Utils is a class of the Framework API.
products:
  - Consumer Goods
release: "264"
---
# Utils

Utils is a class of the Framework API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

- **[Utils Date Function](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_utils_utilsdatefunctions.htm&release=264.0.0&type=5)**  
    The `Utils Date function` contains a set of functions, which you can use to create dates. These functions ensure that dates are always used and localized with correct data types.
- **[Utils.helper.ExternalFileUtils](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_helper_externalfileutils.htm&release=264.0.0&type=5)**  
    Framework uses Utils.helper.ExternalFileUtils, a new utility class, to manage the loading of external libraries in Consumer Goods Cloud Modeler and use it in the UI container on the mobile device.
- **[Utils.widget.SignatureCapture()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_widget.htm&release=264.0.0&type=5)**  
    Signature Capture Widget enables the signature control on the device. The signature capture control uses a DIV to specify the signature area. The Pkey and table name for each signature control is passed to the widget as a blob object. Framework forms the path, and then the path is updated in the Business Object.
- **[addDays2AnsiFullDate(sDate, iDays)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_add_days_two_ansi_full_dates_date_iday.htm&release=264.0.0&type=5)**  
    Adds the given number of days to the given ANSI date. Result also contains time information.
- **[addDays2AnsiDate(sDate, iDays)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_add_days_two_ansi_dates_date_idays.htm&release=264.0.0&type=5)**  
    Adds the given number of days to the given ANSI date.
- **[appendString(text, suffix)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_append_string_text_suffix.htm&release=264.0.0&type=5)**  
    Appends suffix to the text if text doesn't end with a suffix.
- **[convertAnsiDate2Date(value)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_convert_ansi_date_to_date_value.htm&release=264.0.0&type=5)**  
    This topic describes the convertAnsiDate2Date(value) function.
- **[convertAnsiDateToLocaleDate(ansiDate)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_convert_ansi_date_to_locale_date_ans.htm&release=264.0.0&type=5)**  
    This topic describes the convertAnsiDateToLocaleDate(ansiDate) function.
- **[convertAnsiTime2Time(value)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_convert_ansi_time_to_time_value.htm&release=264.0.0&type=5)**  
    This topic describes the convertAnsiTime2Time(value) function.
- **[convertDate2Ansi(value)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_convert_date_to_ansi_value.htm&release=264.0.0&type=5)**  
    This topic describes the convertDate2Ansi(value) function.
- **[convertFullDate2Ansi(value)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_convert_full_date_to_ansi_value.htm&release=264.0.0&type=5)**  
    Converts a date object to the string yyyy-mm-dd hh:mm:ss.
- **[convertFullDate2Time(value)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_convert_full_date_to_time_value.htm&release=264.0.0&type=5)**  
    This topic describes the convertFullDate2Time(value) function.
- **[convertLocaleDateToAnsiDate(localeDate)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_convert_locale_date_to_ansi_date_loc.htm&release=264.0.0&type=5)**  
    This topic describes the convertLocaleDateToAnsiDate(localeDate) function.
- **[convertTime2Ansi(value)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_convert_time_to_ansi_value.htm&release=264.0.0&type=5)**  
    This topic describes the convertTime2Ansi(value) function.
- **[convertAnsiDateTime2AnsiDate(string)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_convertansidatetimeansidate.htm&release=264.0.0&type=5)**  
    Converts an input parameter (string) containing date and time in ANSI format to date in ANSI format by removing the time component from the input.
- **[createAnsiToday()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_create_ansi_today.htm&release=264.0.0&type=5)**  
    This topic describes the createAnsiToday() function.
- **[createDateToday()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_create_date_today.htm&release=264.0.0&type=5)**  
    This topic describes the createDateToday() function.
- **[createDictionary()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_createdictionary.htm&release=264.0.0&type=5)**  
    Dictionary API is used to create dictionary function. Dictionary is a small structure that allows the storage of key value pairs. There are no restrictions assigned to either the keys or the values.
- **[distanceBetween(lat1Deg, lon1Deg, lat2Deg, lon2Deg, distanceUnit)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_distancebetween.htm&release=264.0.0&type=5)**  
    Returns a decimal value, which is the distance between the first and the second locations whose geographic coordinates are passed as parameters to the distanceBetween function. The unit of the distance can be kilometers or miles based on the value of the distanceUnit parameter.
- **[echoAsync(value)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_echoasyncvalue.htm&release=264.0.0&type=5)**  
    Asynchronous echo function resolves the first parameter it receives. It can be called as a Logic type action to write values to the process context.
- **[echo(value)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_echovalue.htm&release=264.0.0&type=5)**  
    Echo function returns the parameter it receives. It can be called as a Logic type action to write values to the process context.
- **[endsWith(text, suffix)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_endswithtext_suffix.htm&release=264.0.0&type=5)**  
    Check whether text ends with suffix. Comparison is case-sensitive.
- **[getApplicationRuntimeVersion()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_utils_getapplicationruntimeversion.htm&release=264.0.0&type=5)**  
    Use this function to fetch the application’s run time version details. This function matches the Modeler Update Package (MUP) installed on the used Modeler environment.
- **[getCalendarWeek(value)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_get_calendar_week_value.htm&release=264.0.0&type=5)**  
    Learn about the getCalendarWeek(value) function.
- **[getCurrentPosition()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_get_current_position.htm&release=264.0.0&type=5)**  
    Gets the current device GPS position of a mobile device by querying the device’s location services and returns coordinates if available. By default, if high accuracy using GPS is not available, the mobile app switches to coarse location using cell or WiFi.
- **[getDeviceTimeZone()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_device_time_zone_value.htm&release=264.0.0&type=5)**  
    Learn about the getDeviceTimeZone() function.
- **[getGeneratorVersion()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_utils_getgeneratorversion.htm&release=264.0.0&type=5)**  
    Use this function to retrieve the version details of Code Generator, which is used to build run-time artifacts.
- **[getModelerWebServiceVersion()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_utils_getmodelerwebserviceversion.htm&release=264.0.0&type=5)**  
    Use this function to retrieve the web service version details of Consumer Goods Cloud Modeler.
- **[getMaxDate()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_get_max_date.htm&release=264.0.0&type=5)**  
    Learn about the getMaxDate() function.
- **[getMinDate()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_get_min_date.htm&release=264.0.0&type=5)**  
    Learn about the getMinDate() function.
- **[getModelerClientVersion()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_utils_getmodelerclientversion.htm&release=264.0.0&type=5)**  
    Use this function to fetch the client version details of Consumer Goods Cloud Modeler.
- **[getPackageCreationDate()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_utils_getpackagecreationdate.htm&release=264.0.0&type=5)**  
    Use this function to retrieve the creation date of a package.
- **[getToggleListObject(toggleId,restrictToItemIds)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_get_toggle_list_object_toggle_id_re.htm&release=264.0.0&type=5)**  
    Learn about the getToggleListObject(toggleId,restrictToItemIds) function.
- **[getVersionsAsync()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_utils_getversionsasync.htm&release=264.0.0&type=5)**  
    Use this function to fetch the version information of software components.
- **[isBlankString(text)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_is_blank_string_text.htm&release=264.0.0&type=5)**  
    Use this function to verify whether the text is blank, containing only spaces and CRLF.
- **[isDefined(variable)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_defined_variable.htm&release=264.0.0&type=5)**  
    Returns false if the argument is null or undefined. Otherwise, returns true.
- **[isEmptyString(variable)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_empty_string_variable.htm&release=264.0.0&type=5)**  
    Returns true if the argument is emptyString, blank, null, or undefined. Otherwise, returns false.
- **[isTime(value)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_time_value.htm&release=264.0.0&type=5)**  
    Learn about the isTime(value) function.
- **[Localization.localize()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_localization_localize.htm&release=264.0.0&type=5)**  
    Use this function to convert the date and time to the specified format. Consumer Goods Mobile App Framework uses a third-party library for date-time localization. If you request for date time translations, this function returns the formatted date according to the globally set locale. If the specified languageCode isn’t available or loaded, the english locale is set as default. languageCode must be as per ISO 3166 standard.
- **[replaceMessageParameters (inputString, jsParams)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_replacemessageparameters_input.htm&release=264.0.0&type=5)**  
    Use this function to replace parameters in a message string. Message parameters must be of the form #name#.
- **[round(value, precision, mode)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_round.htm&release=264.0.0&type=5)**  
    This function returns a value that’s rounded to the specified number of digits in the precision parameter.
- **[roundDown(value, precision)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_rounddown.htm&release=264.0.0&type=5)**  
    This function returns a value that’s rounded down to the specified number of digits in the precision parameter.
- **[roundDownToNearestMultipleOf(value, base)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_rounddowntonearestmultiple.htm&release=264.0.0&type=5)**  
    This function returns a value that’s rounded to the next smaller multiple of base.
- **[roundFinancial(value, precision)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_roundfinancial.htm&release=264.0.0&type=5)**  
    This function returns a value that’s rounded financially to the specified number of digits in the precision parameter.
- **[roundToNearestMultipleOf(value, base)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_roundtonearestmultiple.htm&release=264.0.0&type=5)**  
    This function returns a value that’s rounded to the closest multiple of base.
- **[roundUp(value, precision)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_roundup.htm&release=264.0.0&type=5)**  
    This function returns a value that’s rounded up to the specified number of digits in the precision parameter.
- **[roundUpToNearestMultipleOf(value, base)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_rounduptonearestmultiple.htm&release=264.0.0&type=5)**  
    This function returns a value that’s rounded to the next greater multiple of base.
- **[ApplicationContext.setOnGroup(<settingsGroup>, <setting>, <value>)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_setappcontextobjvalue.htm&release=264.0.0&type=5)**  
    The ApplicationContext.setOnGroup(<settingsGroup>, <setting>, <value>) method sets the client ID for the Google Map widget as ApplicationContext.setOnGroup("mapSettings", "client", <value>). This updates the settings of Google Maps API.
- **[setMinConnectionTypeForReplication](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_setminconnectiontypeforreplication.htm&release=264.0.0&type=5)**  
    Use this function to set the minimum connection type that’s required to run a replication.
- **[startsWith(text, prefix)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_starts_with_text_prefix.htm&release=264.0.0&type=5)**  
    Use this function to verify whether text starts with prefix. The comparison is case-sensitive.
- **[stripStringStart(text, stripText)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_strip_string_start_text_strip_text.htm&release=264.0.0&type=5)**  
    Use this function to strip text from the start of a string’s text.
- **[Utils.openImageEditor(listItem)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_helper_utils_openimageeditor.htm&release=264.0.0&type=5)**  
    Use this function to focus on the problem area in a picture and highlight it by using the Sketch option.