---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c36c9f9fe6a29b21309c350ea61f0a11df963c3d2d347dd5ab3fef00679f3a23
title: All Formula Operators and Functions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 600d30baddce80dc710c99217ed4f84f08187440592014591320660eb7a8d2ed
description: Use operators and functions when building formulas. All functions are available everywhere that you can include a formula such as formula fields, validation rules, approval processes, and workflow rules, unless otherwise specified.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# All Formula Operators and Functions

Use operators and functions when building formulas. All functions are available everywhere that you can include a formula such as formula fields, validation rules, approval processes, and workflow rules, unless otherwise specified.

- **[\+ (Add)](https://help.salesforce.com/s/articleView?id=platform.customize_functions_add.htm&release=264.0.0&type=5)**  
    Calculates the sum of two values.
- **[\- (Subtract)](https://help.salesforce.com/s/articleView?id=platform.customize_functions_subtract.htm&release=264.0.0&type=5)**  
    Calculates the difference of two values.
- **[\* (Multiply)](https://help.salesforce.com/s/articleView?id=platform.customize_functions_multiply.htm&release=264.0.0&type=5)**  
    Multiplies its values.
- **[/ (Divide)](https://help.salesforce.com/s/articleView?id=platform.customize_functions_divide.htm&release=264.0.0&type=5)**  
    Divides its values.
- **[^ (Exponentiation)](https://help.salesforce.com/s/articleView?id=platform.customize_functions_exponentiation.htm&release=264.0.0&type=5)**  
    Raises a number to a power of a specified number.
- **[() (Open Parenthesis and Close Parenthesis)](https://help.salesforce.com/s/articleView?id=platform.customize_functions_open_parenthesis_and_close_parenthesis.htm&release=264.0.0&type=5)**  
    Specifies that the expressions within the open parenthesis and close parenthesis are evaluated first. All other expressions are evaluated using standard operator precedence.
- **[\= and == (Equal)](https://help.salesforce.com/s/articleView?id=platform.customize_functions_and_equal.htm&release=264.0.0&type=5)**  
    Evaluates if two values are equivalent. The = and == operators are interchangeable.
- **[<> and != (Not Equal)](https://help.salesforce.com/s/articleView?id=platform.customize_functions_not_equal.htm&release=264.0.0&type=5)**  
    Evaluates if two values aren’t equivalent.
- **[< (Less Than)](https://help.salesforce.com/s/articleView?id=platform.customize_functions_less_than.htm&release=264.0.0&type=5)**  
    Evaluates if a value is less than the value that follows this symbol.
- **[\> (Greater Than)](https://help.salesforce.com/s/articleView?id=platform.customize_functions_greater_than.htm&release=264.0.0&type=5)**  
    Evaluates if a value is greater than the value that follows this symbol.
- **[<= (Less Than or Equal)](https://help.salesforce.com/s/articleView?id=platform.customize_functions_less_than_or_equal.htm&release=264.0.0&type=5)**  
    Evaluates if a value is less than or equal to the value that follows this symbol.
- **[\>= (Greater Than or Equal)](https://help.salesforce.com/s/articleView?id=platform.customize_functions_greater_than_or_equal.htm&release=264.0.0&type=5)**  
    Evaluates if a value is greater than or equal to the value that follows this symbol.
- **[&& (AND)](https://help.salesforce.com/s/articleView?id=platform.customize_functions_and.htm&release=264.0.0&type=5)**  
    Evaluates if two values or expressions are both true. Use this operator as an alternative to the logical function AND.
- **[|| (OR)](https://help.salesforce.com/s/articleView?id=platform.customize_functions_or.htm&release=264.0.0&type=5)**  
    Evaluates if at least one of multiple values or expressions is true. Use this operator as an alternative to the logical function OR.
- **[& and + (Concatenate)](https://help.salesforce.com/s/articleView?id=platform.customize_functions_and_concatenate.htm&release=264.0.0&type=5)**  
    Connects two or more strings.
- **[ABS](https://help.salesforce.com/s/articleView?id=platform.customize_functions_abs.htm&release=264.0.0&type=5)**  
    Calculates the absolute value of a number. The absolute value of a number is the number without its positive or negative sign.
- **[ADDMONTHS](https://help.salesforce.com/s/articleView?id=platform.customize_functions_addmonths.htm&release=264.0.0&type=5)**  
    Returns the date that is the indicated number of months before or after a specified date. If the specified date is the last day of the month, the resulting date is the last day of the resulting month. Otherwise, the result has the same date component as the specified date.
- **[AND](https://help.salesforce.com/s/articleView?id=platform.customize_functions_and1.htm&release=264.0.0&type=5)**  
    Returns a TRUE response if all values are true; returns a FALSE response if one or more values are false.
- **[BEGINS](https://help.salesforce.com/s/articleView?id=platform.customize_functions_begins.htm&release=264.0.0&type=5)**  
    Determines if text begins with specific characters and returns TRUE if it does. Returns FALSE if it doesn't.
- **[BLANKVALUE](https://help.salesforce.com/s/articleView?id=platform.customize_functions_blankvalue.htm&release=264.0.0&type=5)**  
    Determines if an expression has a value and returns a substitute expression if it doesn’t. If the expression has a value, returns the value of the expression.
- **[BR](https://help.salesforce.com/s/articleView?id=platform.customize_functions_br.htm&release=264.0.0&type=5)**  
    Inserts a line break in a string of text.
- **[CASE](https://help.salesforce.com/s/articleView?id=platform.customize_functions_case.htm&release=264.0.0&type=5)**  
    Checks a given expression against a series of values. If the expression is equal to a value, returns the corresponding result. If it isn't equal to any of the values, returns the `else_result`.
- **[CASESAFEID](https://help.salesforce.com/s/articleView?id=platform.customize_functions_casesafeid.htm&release=264.0.0&type=5)**  
    Converts a 15-character ID to a case-insensitive 18-character ID. In Salesforce Classic, the function converts only valid Salesforce 15-character IDs. If you pass in an invalid ID, the function returns the ID passed in. In Lightning Experience, the function converts any 15-character ID.
- **[CEILING](https://help.salesforce.com/s/articleView?id=platform.customize_functions_ceiling.htm&release=264.0.0&type=5)**  
    Rounds a number up to the nearest integer, away from zero if negative.
- **[CONTAINS](https://help.salesforce.com/s/articleView?id=platform.customize_functions_contains.htm&release=264.0.0&type=5)**  
    Compares two arguments of text and returns TRUE if the first argument contains the second argument. If not, returns FALSE.
- **[CURRENCYRATE](https://help.salesforce.com/s/articleView?id=platform.customize_functions_currencyrate.htm&release=264.0.0&type=5)**  
    Returns the conversion rate to the corporate currency for the given currency ISO code. If the currency is invalid, returns 1.0.
- **[DATE](https://help.salesforce.com/s/articleView?id=platform.customize_functions_date.htm&release=264.0.0&type=5)**  
    Returns a date value from the year, month, and day values you enter. Salesforce displays an error on the detail page if the value of the DATE function in a formula field is an invalid date, such as February 29 in a non-leap year.
- **[DATEVALUE](https://help.salesforce.com/s/articleView?id=platform.customize_functions_datevalue.htm&release=264.0.0&type=5)**  
    Returns a date value for a date/time or text expression.
- **[DATETIMEVALUE](https://help.salesforce.com/s/articleView?id=platform.customize_functions_datetimevalue.htm&release=264.0.0&type=5)**  
    Returns a year, month, day, and GMT time value.
- **[DAY](https://help.salesforce.com/s/articleView?id=platform.customize_functions_day.htm&release=264.0.0&type=5)**  
    Returns a day of the month in the form of a number from 1 through 31.
- **[DISTANCE](https://help.salesforce.com/s/articleView?id=platform.customize_functions_distance.htm&release=264.0.0&type=5)**  
    Calculates the distance between two locations in miles or kilometers.
- **[EXP](https://help.salesforce.com/s/articleView?id=platform.customize_functions_exp.htm&release=264.0.0&type=5)**  
    Returns a value for e raised to the power of a number you specify.
- **[FIND](https://help.salesforce.com/s/articleView?id=platform.customize_functions_find.htm&release=264.0.0&type=5)**  
    Returns the position of a string within a string of text represented as a number.
- **[FLOOR](https://help.salesforce.com/s/articleView?id=platform.customize_functions_floor.htm&release=264.0.0&type=5)**  
    Returns a number rounded down to the nearest integer, towards zero if negative.
- **[GEOLOCATION](https://help.salesforce.com/s/articleView?id=platform.customize_functions_geolocation.htm&release=264.0.0&type=5)**  
    Returns a geolocation based on the provided latitude and longitude. Must be used with the DISTANCE function.
- **[GETRECORDIDS](https://help.salesforce.com/s/articleView?id=platform.customize_functions_getrecordsids.htm&release=264.0.0&type=5)**  
    Returns an array of strings in the form of record IDs for the selected records in a list, such as a list view or related list.
- **[GETSESSIONID](https://help.salesforce.com/s/articleView?id=platform.customize_functions_getsessionid.htm&release=264.0.0&type=5)**  
    Returns the user’s session ID.
- **[HOUR](https://help.salesforce.com/s/articleView?id=platform.customize_functions_hour.htm&release=264.0.0&type=5)**  
    Returns the local time hour value without the date in the form of a number from 1 through 24.
- **[HTMLENCODE](https://help.salesforce.com/s/articleView?id=platform.customize_functions_htmlencode.htm&release=264.0.0&type=5)**  
    Encodes text and merge field values for use in HTML by replacing characters that are reserved in HTML, such as the greater-than sign (>), with HTML entity equivalents, such as `&gt;`.
- **[HYPERLINK](https://help.salesforce.com/s/articleView?id=platform.customize_functions_hyperlink.htm&release=264.0.0&type=5)**  
    Creates a link to a URL specified that is linkable from the text specified.
- **[IF](https://help.salesforce.com/s/articleView?id=platform.customize_functions_if.htm&release=264.0.0&type=5)**  
    Determines if expressions are true or false. Returns a given value if true and another value if false.
- **[IMAGE](https://help.salesforce.com/s/articleView?id=platform.customize_functions_image.htm&release=264.0.0&type=5)**  
    Inserts an image with alternate text and height and width specifications.
- **[IMAGEPROXYURL](https://help.salesforce.com/s/articleView?id=platform.customize_functions_imageproxyurl.htm&release=264.0.0&type=5)**  
    Securely retrieves external images and prevents unauthorized requests for user credentials.
- **[INCLUDE](https://help.salesforce.com/s/articleView?id=platform.customize_functions_include.htm&release=264.0.0&type=5)**  
    Returns content from an s-control snippet. Use this function to reuse common code in many s-controls.
- **[INCLUDES](https://help.salesforce.com/s/articleView?id=platform.customize_functions_includes.htm&release=264.0.0&type=5)**  
    Determines if any value selected in a multi-select picklist field equals a text literal you specify.
- **[ISBLANK](https://help.salesforce.com/s/articleView?id=platform.customize_functions_isblank.htm&release=264.0.0&type=5)**  
    Determines if an expression has a value and returns TRUE if it does not. If it contains a value, this function returns FALSE.
- **[ISCHANGED](https://help.salesforce.com/s/articleView?id=platform.customize_functions_ischanged.htm&release=264.0.0&type=5)**  
    Compares the value of a field to the previous value and returns TRUE if the values are different. If the values are the same, this function returns FALSE.
- **[ISCLONE](https://help.salesforce.com/s/articleView?id=platform.customize_functions_isclone.htm&release=264.0.0&type=5)**  
    Checks if the record is a clone of another record and returns TRUE if one item is a clone. Otherwise, returns FALSE.
- **[ISNEW](https://help.salesforce.com/s/articleView?id=platform.customize_functions_isnew.htm&release=264.0.0&type=5)**  
    Checks if the formula is running during the creation of a new record and returns TRUE if it is. If an existing record is being updated, this function returns FALSE.
- **[ISNULL](https://help.salesforce.com/s/articleView?id=platform.customize_functions_isnull.htm&release=264.0.0&type=5)**  
    Determines if an expression is null (blank) and returns TRUE if it is. If it contains a value, this function returns FALSE.
- **[ISNUMBER](https://help.salesforce.com/s/articleView?id=platform.customize_functions_isnumber.htm&release=264.0.0&type=5)**  
    Determines if a text value is a number and returns TRUE if it is. Otherwise, returns FALSE.
- **[ISPICKVAL](https://help.salesforce.com/s/articleView?id=platform.customize_functions_ispickval.htm&release=264.0.0&type=5)**  
    Determines if the value of a picklist field is equal to a text literal you specify.
- **[JSENCODE](https://help.salesforce.com/s/articleView?id=platform.customize_functions_jsencode.htm&release=264.0.0&type=5)**  
    Encodes text and merge field values for use in JavaScript by inserting escape characters, such as a backslash (\\), before unsafe JavaScript characters, such as the apostrophe (').
- **[JSINHTMLENCODE](https://help.salesforce.com/s/articleView?id=platform.customize_functions_jsinhtmlencode.htm&release=264.0.0&type=5)**  
    Encodes text and merge field values for use in JavaScript inside HTML tags by replacing characters that are reserved in HTML with HTML entity equivalents and inserting escape characters before unsafe JavaScript characters.
- **[JUNCTIONIDLIST](https://help.salesforce.com/s/articleView?id=platform.customize_functions_junctionidlist.htm&release=264.0.0&type=5)**  
    Returns a JunctionIDList based on the provided IDs.
- **[LEFT](https://help.salesforce.com/s/articleView?id=platform.customize_functions_left.htm&release=264.0.0&type=5)**  
    Returns the specified number of characters from the beginning of a text string.
- **[LEN](https://help.salesforce.com/s/articleView?id=platform.customize_functions_len.htm&release=264.0.0&type=5)**  
    Returns the number of characters in a specified text string.
- **[LINKTO](https://help.salesforce.com/s/articleView?id=platform.customize_functions_linkto.htm&release=264.0.0&type=5)**  
    Returns a relative URL in the form of a link (href and anchor tags) for a custom s-control or Salesforce page.
- **[LN](https://help.salesforce.com/s/articleView?id=platform.customize_functions_ln.htm&release=264.0.0&type=5)**  
    Returns the natural logarithm of a specified number. Natural logarithms are based on the constant e value of 2.71828182845904.
- **[LOG](https://help.salesforce.com/s/articleView?id=platform.customize_functions_log.htm&release=264.0.0&type=5)**  
    Returns the base 10 logarithm of a number.
- **[LOWER](https://help.salesforce.com/s/articleView?id=platform.customize_functions_lower.htm&release=264.0.0&type=5)**  
    Converts all letters in the specified text string to lowercase. Any characters that are not letters are unaffected by this function. Locale rules are applied if a locale is provided.
- **[LPAD](https://help.salesforce.com/s/articleView?id=platform.customize_functions_lpad.htm&release=264.0.0&type=5)**  
    Inserts characters you specify to the left-side of a text string.
- **[MAX](https://help.salesforce.com/s/articleView?id=platform.customize_functions_max.htm&release=264.0.0&type=5)**  
    Returns the highest number from a list of numbers.
- **[MCEILING](https://help.salesforce.com/s/articleView?id=platform.customize_functions_mceiling.htm&release=264.0.0&type=5)**  
    Rounds a number up to the nearest integer, towards zero if negative.
- **[MFLOOR](https://help.salesforce.com/s/articleView?id=platform.customize_functions_mfloor.htm&release=264.0.0&type=5)**  
    Rounds a number down to the nearest integer, away from zero if negative.
- **[MID](https://help.salesforce.com/s/articleView?id=platform.customize_functions_mid.htm&release=264.0.0&type=5)**  
    Returns the specified number of characters from the middle of a text string given the starting position.
- **[MILLISECOND](https://help.salesforce.com/s/articleView?id=platform.customize_functions_millisecond.htm&release=264.0.0&type=5)**  
    Returns a milliseconds value in the form of a number from 0 through 999.
- **[MIN](https://help.salesforce.com/s/articleView?id=platform.customize_functions_min.htm&release=264.0.0&type=5)**  
    Returns the lowest number from a list of numbers.
- **[MINUTE](https://help.salesforce.com/s/articleView?id=platform.customize_functions_minute.htm&release=264.0.0&type=5)**  
    Returns a minute value in the form of a number from 0 through 60.
- **[MOD](https://help.salesforce.com/s/articleView?id=platform.customize_functions_mod.htm&release=264.0.0&type=5)**  
    Returns a remainder after a number is divided by a specified divisor.
- **[MONTH](https://help.salesforce.com/s/articleView?id=platform.customize_functions_month.htm&release=264.0.0&type=5)**  
    Returns the month, a number from 1 (January) through 12 (December) in number format of a given date.
- **[NOT](https://help.salesforce.com/s/articleView?id=platform.customize_functions_not.htm&release=264.0.0&type=5)**  
    Returns FALSE for TRUE and TRUE for FALSE.
- **[NOW](https://help.salesforce.com/s/articleView?id=platform.customize_functions_now.htm&release=264.0.0&type=5)**  
    Returns a date/time representing the current moment.
- **[NULLVALUE](https://help.salesforce.com/s/articleView?id=platform.customize_functions_nullvalue.htm&release=264.0.0&type=5)**  
    Determines if an expression is null (blank) and returns a substitute expression if it is. If the expression is not blank, returns value of the expression.
- **[OR](https://help.salesforce.com/s/articleView?id=platform.customize_functions_or_0.htm&release=264.0.0&type=5)**  
    Determines if expressions are true or false. Returns TRUE if any expression is true. Returns FALSE if all expressions are false.
- **[PARENTGROUPVAL](https://help.salesforce.com/s/articleView?id=platform.customize_functions_parentgroupval.htm&release=264.0.0&type=5)**  
    This function returns the value of a specified parent grouping. A “parent” grouping is any level above the one containing the formula.
- **[PREDICT](https://help.salesforce.com/s/articleView?id=platform.customize_functions_predict.htm&release=264.0.0&type=5)**  
    Returns an Einstein Discovery prediction for a record based on the specified record ID or for a list of fields and their values.
- **[PREVGROUPVAL](https://help.salesforce.com/s/articleView?id=platform.customize_functions_prevgroupval.htm&release=264.0.0&type=5)**  
    This function returns the value of a specified previous grouping. A “previous” grouping is one that comes before the current grouping in the report.
- **[PRIORVALUE](https://help.salesforce.com/s/articleView?id=platform.customize_functions_priorvalue.htm&release=264.0.0&type=5)**  
    Returns the previous value of a field.
- **[REGEX](https://help.salesforce.com/s/articleView?id=platform.customize_functions_regex.htm&release=264.0.0&type=5)**  
    Compares a text field to a regular expression and returns TRUE if there is a match. Otherwise, returns FALSE.
- **[REQUIRESCRIPT](https://help.salesforce.com/s/articleView?id=platform.customize_functions_requirescript.htm&release=264.0.0&type=5)**  
    Returns a script tag with URL source that you specify. Use this function when referencing the Lightning Platform AJAX Toolkit or other JavaScript toolkits.
- **[REVERSE](https://help.salesforce.com/s/articleView?id=platform.customize_functions_reverse.htm&release=264.0.0&type=5)**  
    Returns the characters of a source text string in reverse order.
- **[RIGHT](https://help.salesforce.com/s/articleView?id=platform.customize_functions_right.htm&release=264.0.0&type=5)**  
    Returns the specified number of characters from the end of a text string.
- **[ROUND](https://help.salesforce.com/s/articleView?id=platform.customize_functions_round.htm&release=264.0.0&type=5)**  
    Returns the nearest number to a number you specify, constraining the new number by a specified number of digits.
- **[RPAD](https://help.salesforce.com/s/articleView?id=platform.customize_functions_rpad.htm&release=264.0.0&type=5)**  
    Inserts characters that you specify to the right-side of a text string.
- **[SECOND](https://help.salesforce.com/s/articleView?id=platform.customize_functions_second.htm&release=264.0.0&type=5)**  
    Returns a seconds value in the form of a number from 0 through 60.
- **[SQRT](https://help.salesforce.com/s/articleView?id=platform.customize_functions_sqrt.htm&release=264.0.0&type=5)**  
    Returns the positive square root of a given number.
- **[SUBSTITUTE](https://help.salesforce.com/s/articleView?id=platform.customize_functions_substitute.htm&release=264.0.0&type=5)**  
    Substitutes new text for old text in a text string.
- **[TEXT](https://help.salesforce.com/s/articleView?id=platform.customize_functions_text.htm&release=264.0.0&type=5)**  
    Converts a percent, number, date, date/time, or currency type field into text anywhere formulas are used. Also, converts picklist values to text in approval rules, approval step rules, workflow rules, escalation rules, assignment rules, auto-response rules, validation rules, formula fields, field updates, and custom buttons and links.
- **[TIMENOW](https://help.salesforce.com/s/articleView?id=platform.customize_functions_timenow.htm&release=264.0.0&type=5)**  
    Returns a time value in GMT representing the current moment. Use this function instead of the NOW function if you only want to track time, without a date.
- **[TIMEVALUE](https://help.salesforce.com/s/articleView?id=platform.customize_functions_timevalue.htm&release=264.0.0&type=5)**  
    Returns the time value without the date, such as business hours.
- **[TODAY](https://help.salesforce.com/s/articleView?id=platform.customize_functions_today.htm&release=264.0.0&type=5)**  
    Returns the current date as a date data type.
- **[TRIM](https://help.salesforce.com/s/articleView?id=platform.customize_functions_trim.htm&release=264.0.0&type=5)**  
    Removes the spaces and tabs from the beginning and end of a text string.
- **[UPPER](https://help.salesforce.com/s/articleView?id=platform.customize_functions_upper.htm&release=264.0.0&type=5)**  
    Converts all letters in the specified text string to uppercase.
- **[URLENCODE](https://help.salesforce.com/s/articleView?id=platform.customize_functions_urlencode.htm&release=264.0.0&type=5)**  
    Encodes text and merge field values for use in URLs by replacing characters that are illegal in URLs, such as blank spaces, with the code that represent those characters as defined in RFC 3986, Uniform Resource Identifier (URI): Generic Syntax.
- **[URLFOR](https://help.salesforce.com/s/articleView?id=platform.customize_functions_urlfor.htm&release=264.0.0&type=5)**  
    Returns a URL for an action, an s-control, a Visualforce page, or a file in a static resource archive. URLFOR is available for use in custom buttons and links, s-controls, and Visualforce pages.
- **[VALUE](https://help.salesforce.com/s/articleView?id=platform.customize_functions_value.htm&release=264.0.0&type=5)**  
    Converts a text string to a number.
- **[VLOOKUP](https://help.salesforce.com/s/articleView?id=platform.customize_functions_vlookup.htm&release=264.0.0&type=5)**  
    Returns a value by looking up a related value on a custom object similar to the VLOOKUP() Excel function. This function is only available in validation rules.
- **[WEEKDAY](https://help.salesforce.com/s/articleView?id=platform.customize_functions_weekday.htm&release=264.0.0&type=5)**  
    Returns the day of the week for the given date, using 1 for Sunday, 2 for Monday, through 7 for Saturday.
- **[YEAR](https://help.salesforce.com/s/articleView?id=platform.customize_functions_year.htm&release=264.0.0&type=5)**  
    Returns the four-digit year in number format of a given date.