---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 833fdbe3abb8c12dd7c2c4445b240baadaa9c85b8cd74975297af2f60f589171
title: Format Numbers and Null Values
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/formatting_specific_numbers.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/formatting_specific_numbers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ef1a6ec09f049d75e15a95c3581d1b0c4a1ba03549b57e21f00e181252fded28
description: Format numbers and null values, including custom number formats and currency.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Format Numbers and Null Values

You can specify the format for numeric values that display in your viz, including measures, dimensions, parameters, calculated fields, and axis labels. When specifying a number format, you can select from a set of standard formats, such as number, currency, scientific, and percentage. You can also define a custom number format with the option to include special characters.

When a measure contains null values, you can use formatting to handle the null values in a different way, such as replacing nulls with zeros or hiding them.

## For Tableau Desktop

### Specify a number format

1. Right-click (control-click on Mac) a number in the view and select Format.
2. In the Format pane, click the Numbers drop-down menu.
3. Select a number format.
    
    Some formats require additional settings. For example, if you select Scientific, you must also specify the number of decimal places.
    
    ![Formatting pane with options to select how many decimal points for scientific numbers.](/tableau/current/en-us/public/desktop/en-us/Img/numbers1.png)

Here are the number formats and associated options available in Tableau.

<table class="table--plain"><tbody><tr><td style="text-align: center;">NUMBER&nbsp;FORMAT</td><td style="text-align: center;">FORMAT&nbsp;OPTIONS</td></tr><tr><td><b>Automatic</b>: format is automatically selected based on either the format specified by the data source or the data contained in the field.</td><td>None.</td></tr><tr><td><b>Number (Standard)</b>: format is based on locale selected.</td><td><b>Locale</b>: number format changes based on the geographical location selected.</td></tr><tr><td><b>Number (Custom)</b>: format is customized to your choice.</td><td><p><b>Decimal Places</b>: the number of decimal places to display.</p><p><b>Negative Values</b>: how negative values are displayed.</p><p><b>Units</b>: the number is displayed using the specified units. For example, if the number is 20,000 and the units are thousands, the number will be displayed as 20K.</p><p><b>Prefix/Suffix</b>: characters that precede and follow each displayed number.</p><p><b>Include thousands separators</b>: whether the number shows separators every thousand (example: 100,000 vs. 100000).</p></td></tr><tr><td><b>Currency (Standard)</b>: format and currency symbol is based on locale selected.</td><td><b>Locale</b>: currency format based on the geographical location selected.</td></tr><tr><td><b>Currency (Custom)</b>: format and currency symbol is customized to your choice.</td><td><p><b>Decimal Places</b>: the number of decimal places to display.</p><p><b>Negative Values</b>: how negative values are displayed.</p><p><b>Units</b>: the number is displayed using the specified units. For example, if the number is 20,000 and the units are thousands, the number is displayed as 20K.</p><p><b>Prefix/Suffix</b>: characters that precede and follow each displayed number.</p><p><b>Include thousands separators</b>: whether the number shows separators every thousand (example: 100,000 vs. 100000).</p></td></tr><tr><td><b>Scientific</b>: numbers are displayed in scientific notation.</td><td><b>Decimal</b>: the number of decimal places to display.</td></tr><tr><td><b>Percentage</b>: numbers are displayed as a percentage with the percent symbol. The value of 1 is interpreted as 100% and 0 as 0%</td><td><b>Decimal</b>: the number of decimal places to display.</td></tr><tr><td><b>Custom</b>: format is based entirely on what is specified in the format options.</td><td><b>Custom</b>: type in the format you want to use, including special characters (optional). See "Define a custom number format" in this topic for details.</td></tr></tbody></table>

### Scale values automatically

With the `[scale]` token, you can format custom number strings to dynamically scale values and append the appropriate International System of Unit (SI) suffixes based on their magnitude.

This token is ideal when a single field spans multiple magnitudes (such as thousands and millions), which ensures that each value is displayed clearly in a readable format, avoiding the need for a uniform unit across the column.

While Display Units (such as Thousands, Millions, or Billions) enforce a single fixed unit across all values in a field, the `[scale]` token applies dynamic scaling per individual value.

- **Display Units**: Best for enforcing uniform units across all numbers.
- **`[scale]` token**: Best for adaptive, value-level formatting within a single field.

#### How the `[scale]` token works

Applying `[scale]` to a custom format triggers the following process:

- Tableau evaluates every data point individually.
- Values are divided by powers of 1,000 as appropriate.
- The output is appended with a matching SI suffix.

#### Scaled value formatting examples

Using 0.0`[scale]`:

- 12 renders as 12.0
- 1,000 renders as 1.0k
- 1,500,000 renders as 1.5M
- 2,300,000,000 renders as 2.3G
- 0.004 renders as 4.0m

#### Use `[scale]` in a custom value string

1. Right-click (or Control-click on macOS) the target number in your view and choose Format.
2. Navigate to the Format pane, open the Numbers dropdown menu, and select Custom.
3. Insert the `[scale]` token into the Format input box (for example, `0.0[scale]`).

#### Important notes on suffixes and units

- `[scale]` utilizes standard SI prefixes, including `k`, `M`, `G`, and `T` for larger numbers, and `m`, `µ`, and `n` for smaller numbers.
- SI unit prefixes differ from standard Display Units labels. For instance, 1,000,000,000 displays using `G` (giga) rather than `B` (billions).
- The `[scale]` tag is typed directly into the custom number formatting text string.

### Define a custom number format

To apply a custom number format in your viz:

1. Right-click (control-click on Mac) a number in the view and select Format.
2. In the Format pane, click the Numbers drop-down menu and select Custom.
3. In the Format field, define your formatting preferences using the following syntax: `Positive number format;Negative number format;Zero values`.

When defining your number format code, keep in mind that:

- You can specify the formatting for up to three types of numbers in the following order: positive numbers, negative numbers, and zeros.
- Each number type must be separated by a semicolon (;).
- If you specify only one number type, the format for that type is used for all numbers.
- If you specify two number types, the format for the first type is applied to positive numbers and zeros, while the format for the second type is applied to negative numbers.
- If you skip types in your number format code, you must include a semicolon (;) for each of the missing types.

#### Custom number format examples

Refer to the following table for examples of commonly used custom number format codes that you can use in your viz.

The syntax has three portions: `<positive number format>;<negative number format>;<zero format>` separated by semicolons.

<table class="table--plain">
                        <tbody><tr>
                            <td style="text-align: center;">USE&nbsp;CASE</td>
                            <td>
                                <p style="text-align: center;">NUMBER&nbsp;CODE&nbsp;SYNTAX</p>
                            </td>
                            <td style="text-align: center;">EXAMPLE&nbsp;OUTPUT</td>
                        </tr>
                        </tbody><tbody>
                            <tr>
                                <td>Show only positive values</td>
                                <td>
                                    <p>#,##; ; </p>
                                    <p>(note a blank space after the 2nd and 3rd semicolon)</p>
                                </td>
                                <td>Positive values: 1,234
<br>Negative values: (only the blank space displays)
<br>Zero values: (only the blank space displays)</td>
                            </tr>
                            <tr>
                                <td>Show only negative values</td>
                                <td>;-#,##;</td>
                                <td>Positive values: (nothing displays)
<br>Negative values: -1,234
<br>Zero values: (nothing displays)
</td>
                            </tr>
                            <tr>
                                <td>Show only zero values</td>
                                <td>;;0;</td>
                                <td>Positive values: (nothing displays)<br>Negative values: (nothing displays)<br>Zero values: 0</td>
                            </tr>
                            <tr>
                                <td>Hide zero values</td>
                                <td>#,###;-#,###;;</td>
                                <td>Positive values: 1,234<br>Negative values: -1,234<br>Zero values: (nothing displays)</td>
                            </tr>
                            <tr>
                                <td>Show negative values in parentheses</td>
                                <td>#,###;(#,###);;</td>
                                <td>Positive values: 1,234<br>Negative values: (1,234)<br>Zero values: (nothing displays)</td>
                            </tr>
                            <tr>
                                <td>Add a character prefix to a value </td>
                                <td>$#,###.##;-$#,###.##;$0;</td>
                                <td>Positive values: $1,234.56<br>Negative values: -$1,234.56<br>Zero values: $0</td>
                            </tr>
                            <tr>
                                <td>Add a character suffix to a value</td>
                                <td>#%;-#%;0%;</td>
                                <td>Positive values: 12%<br>Negative values: -34%<br>Zero values: 0%</td>
                            </tr>
                            <tr>
                                <td>Add text descriptors</td>
                                <td>"$"#,#" Surplus";"$"-##" Shortage"; "$"0;</td>
                                <td>Positive values: $1,234 Surplus <br>Negative values: $-1,234 Shortage<br>Zero values: $0</td>
                            </tr>
                        </tbody>
                    </table>

There are several ways to customize your number format to meet your needs. For more code guidance and examples, see [Review guidelines for customizing a number format](https://support.microsoft.com/en-us/office/review-guidelines-for-customizing-a-number-format-c0a1d1fa-d3f4-4018-96b7-9c9354dd99f5) in the Microsoft Knowledge Base.

**Note:** There are slight deviations between the options described by Microsoft and those available in Tableau. For example, custom number formats that align text within columns aren't relevant in Tableau. Additionally, custom number formats to color code text aren't applicable because you can apply color to text using the Marks card. (For more information on applying color, see [Control the Appearance of Marks in the View](https://help.tableau.com/current/pro/desktop/en-us/viewparts_marks_markproperties.htm).) Be sure to only use custom number formats that apply in Tableau.

#### Include special characters in a custom number format

One of the benefits of custom number formatting is the ability to include special characters or symbols. Symbols can make it easier to quickly understand comparisons between measures and calculations in your viz.

For example, let’s say you want to show a month-over-month comparison of profits for three of your company’s top-selling products. Rather than using the standard label to show that the profit for these products changed +5%, -2%, and 0% label from last month, you can set the custom number format as follows to show these changes as ▲5%,▼2%, and ►0.

![Custom number format defined using special characters  ](/tableau/current/en-us/public/desktop/en-us/Img/CustomNumberFormatCode.png)

### Set the default number format for a field

Right-click (control-click on Mac) the field in the Data pane and select Default Properties \> Number Format.

In the subsequent dialog box, specify a number format to be used whenever the field is added to the view. The default number format is saved with the workbook. It’s also exported when you export the connection information.

**Note:** Formatting numbers using the Format pane overrides any number formatting applied elsewhere.

### Format a measure as currency

The view in the following image shows profit over time. Notice that the profit figures on the vertical axis aren’t formatted as currency.

![ ](/tableau/current/en-us/public/desktop/en-us/Img/FormattingNumbersDates_InitialView.png)

**To format the numbers as currency:**

1. Right-click the Profit axis and choose **Format**.
    
    ![ ](/tableau/current/en-us/public/desktop/en-us/Img/FormattingNumbersDates_FormatAxis.png)
2. On the Axis tab in the Format pane, under Scale, select the **Numbers** drop-down list, and then select one of the following:
    
    **Currency (Standard)** to add a dollar sign and two decimal places to the figures.
    
    ![ ](/tableau/current/en-us/public/desktop/en-us/Img/FormattingNumbersDates_FormatCurrency.png)
    
    **Currency (Custom)** to specify the number of decimal places, how to show negative values, the units, whether to include a prefix or suffix, and whether to include a separator character.

### Use locale to specify number formats

By default, Tableau uses your computer's locale and language settings to format numbers. But you can explicitly set a different locale in the **Format** pane.

The following steps show how to set Swiss German currency, using the same view as in the previous section.

1. Right-click the Profit axis and select **Format**.
2. On the Axis tab, under Scale, select the **Numbers** drop-down list and then select **Currency (Standard)**.
3. In the **Locale** drop-down list, items appear in a **Language (Country)** format. For this example, select **German (Switzerland)**. The view updates to show the sales figures as Swiss Francs, formatted for the German language.

**Tip:** You can change the default currency setting so that every time you drag the Profit measure to a view it uses the settings you want. In the Data pane, right-click **Profit** (or other monetary measure), and select **Default Properties** > **Number Format**. Then format the field as shown above.

### Format null values

When a measure contains null values, they’re usually plotted in a view as zero. However, sometimes that changes the view and you’d rather just suppress null values altogether. You can format each measure to handle null values in a unique way.

**To format null values for a specific field:**

1. Right-click the field in the view that has the null value (Control-click on a Mac) and choose Format.
2. Go to the **Pane** tab.
3. In the Special Values area, specify whether to show the null value using an indicator in the lower right corner of the view, plot it at a default value (such as zero for number fields), hide the value but connect the line, or hide and break the line to indicate that a null value exists.
    
    ![Formatting pane with options on how to show null values.](/tableau/current/en-us/public/desktop/en-us/Img/nullvalues3.png)
4. If you specify text in the **Text** field, it appears in the view for a null value when mark labels are turned on. See [Show and Hide Mark Labels](https://help.tableau.com/current/pro/desktop/en-us/annotations_marklabels_showhideworksheet.htm#show-and-hide-individual-mark-labels).

**Note**: The Special Values area isn’t available for dimensions or discrete measures.

## For Tableau Server or Tableau Cloud

### Specify a number format

When authoring a view on the web, you can specify the number format for a field used in the view.

1. In web editing mode, right-click a measure in the view and select **Format Number**.
    
    ![Measure context menu with option to format numbers.](/tableau/current/en-us/public/desktop/en-us/Img/format_numbers_web1.png)
2. In the dialog box that appears, select a number format.
    
    Some formats provide additional settings. For example, if you select Currency, you can also specify the number of decimal places, as well as the units, and whether or not to include separators, such as commas.
    
    In this example, Sales is formatted as a Currency with zero decimal places and thousand (k) units. Sales numbers in the view update with these settings. Labels and tooltips update as well.
    
    ![A dropdown menu with options for formatting numbers as automatic, standard number, custom number, standard currency, custom currency, percentage, scientific, or custom.](/tableau/current/en-us/public/desktop/en-us/Img/format_numbers_web2.png)
    
    Here are the number formats and associated options available in Tableau.
    
    <table class="table--plain"><tbody><tr><td style="text-align: center;">NUMBER&nbsp;FORMAT</td><td style="text-align: center;">FORMAT&nbsp;OPTIONS</td></tr></tbody><tbody><tr><td><b>Automatic</b>: format is automatically selected based on either the format specified by the data source or the data contained in the field.</td><td>None.</td></tr><tr><td><b>Number (Custom)</b>: format is customized to your choice.</td><td><p><b>Decimal Places</b>: the number of decimal places to display.</p><p><b>Units</b>: the number is displayed using the specified units. For example, if the number is 20,000 and the units are thousands, the number is displayed as 20K.</p><p><b>Include separators</b>: whether the number shows separators every thousand (example: 100,000 vs. 100000).</p></td></tr><tr><td><b>Currency (Custom)</b>: format and currency symbol is customized to your choice.</td><td><p><b>Decimal Places</b>: the number of decimal places to display.</p><p><b>Units</b>: the number is displayed using the specified units. For example, if the number is 20,000 and the units are thousands, the number is displayed as 20K.</p><p><b>Include separators</b>: whether the number shows separators every thousand (example: 100,000 vs. 100000).</p></td></tr><tr><td><b>Percentage (Custom)</b>: numbers are displayed as a percentage with the percent symbol. The value of 1 is interpreted as 100% and
0 as 0%</td><td><b>Decimal Places</b>: the number of decimal places to display.</td></tr><tr><td><b>Scientific (Custom)</b>: numbers are displayed in scientific notation.
								</td><td><b>Decimal Places</b>: the number of decimal places to display.</td></tr></tbody></table>