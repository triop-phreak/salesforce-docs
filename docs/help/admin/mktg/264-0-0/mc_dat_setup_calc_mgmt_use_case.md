---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a7869875af6f6b733431298b985dbcd6fb0aa07b48fa811dd4666ee1338cec4
title: Calculated Dimensions Use Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_setup_calc_mgmt_use_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_setup_calc_mgmt_use_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cdab5e4892ec33ccab49d0b07c634c3cb37ca0af4814171b1316601d53d521e
description: Use these examples when creating calculated dimensions in Intelligence Reports Advanced to easily create fields. Each example contains an explanation with a code sample.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Calculated Dimensions Use Cases

Use these examples when creating calculated dimensions in Intelligence Reports Advanced to easily create fields. Each example contains an explanation with a code sample.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports Advanced</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note Calculated dimensions can be used in pivot tables, reports, and dashboards, not in queries.

Tips:

- For Equals use ‘==’
- For Or use ‘||’
- For And use ‘&&’
- For “not “ use !(expression)

**Extract From a Naming Convention**

You want to create a dimension based on the naming convention of an existing dimension. For example, the Campaign field is built out of the following naming convention: countrycode\_brandcode\_ year\_campaign → “IL\_CK\_2022\_Welcome”

_**Formula**_

EXTRACT(text,delimiter,position)

_**Description**_

Extracts the substring from the given text, at the given position, after splitting by the given delimiter. For example, EXTRACT('a\_b\_c', '\_', 1) returns 'b'.

_**Example**_

To create a Brand Code field, use this function:

```
EXTRACT([Campaign],'_',1)
```

To create a Country field use this function:

```
EXTRACT([Campaign],'_',0)
```

_**Original Data Set**_

 
| Campaign | Email Sends |
| --- | --- |
| IL\_CK\_2022\_Welcome | 50 |
| IL\_CK\_2022\_Birthday | 25 |
| FR\_AB\_2022\_Welcome | 70 |

_**Results with Calculated Dimension**_

 
| Country | Email Sends |
| --- | --- |
| IL | 75 |
| FR | 70 |

**Extract from a Naming Convention and then Coalesce (between Mobile+Email)**

For example, if you store Brand Code in the second position of Push Send Name and in the third position of Email Content Name. In this case you’re unifying two different fields into one. For example, the Push Send Name field is built with this naming convention: Send Name\_Region (e.g 'Welcome\_EMEA). While the Email Content Name field is built with this naming convention: 'BrandCode\_Send Name\_Region' (e.g 'A\_Birthday\_AMER) If you want to create one unified field for the Region from both Email and Push, use the example formula.

_**Formula**_

COALESCE(\[value1, value2, ...\])

_**Description**_

Returns the first value from the list that isn’t empty.

_**Example**_

To create one field that contains Brand Code for both channels follow this logic.

```
var Brand_Mobile = EXTRACT([Push_Send_Name],'',1);
var Brand_Email = EXTRACT([Email_Content_Name],'',2);
return COALESCE([Brand_Mobile, Brand_Email]);
```

_**Email Data Set**_

 
| Email Content Name | Email Sends |
| --- | --- |
| A\_Birthday\_AMER | 10 |
| B\_Promotional\_EMEA | 30 |
| B\_Promotional\_AMER | 15 |

_**Mobile Data Set**_

 
| Push Send Name | Push Deliveries |
| --- | --- |
| Birthday\_AMER | 10 |
| Promotional\_EMEA | 20 |
| Promotional\_APAC | 15 |

_**Results with Calculated Dimension**_

  
| Region (Calc) | Email Sends | Push Deliveries |
| --- | --- | --- |
| AMER | 25 | 10 |
| EMEA | 30 | 20 |
| APAC | 0 | 15 |

**Group Values of a Dimension**

You want to group the values of a field together by category. For example, you want to group all ‘Thank You’ emails and all ‘Welcome’ emails.

_**Formula**_

IF(condition,resultIfTrue,resultIfFalse)

_**Description**_

Returns the second argument if the first argument is true, and the third argument if otherwise.

UPPER(text)

_**Description**_

Converts all lowercase letters in a text string to uppercase.

_**Examples**_

To create 2 groups of emails - one for Thank You messages and one for Welcome messages:

```
IF(UPPER([Email_Subject]) contains 'THANK','Thank-you messages',
IF(UPPER([Email_Subject]) contains 'WELCOME','Introduction messages',[Email_Subject])) 
```

If you have multiple IF/Else cases, you can use this syntax. This is only a suggestion.

```
if(UPPER([Email_Subject]) contains 'THANK') 
{ return 'Thank-you messages'; }
else if(UPPER([Email_Subject]) contains 'WELCOME') 
{ return 'WELCOME'; } 
else {return [Email_Subject];}
```

_**Original Data Set**_

 
| Email Subject | Email Sends |
| --- | --- |
| Thanks for your purchase | 10 |
| Welcome to Northern Trail Outfitters! | 20 |
| A 20% off Welcome from NTO | 15 |
| Thanks for signing up | 5 |
| Welcome to NTO | 10 |
| Thank You for Reaching Out! | 15 |

_**Results with Calculated Dimension**_

 
| Grouped Subject (Calculated) | Email Sends |
| --- | --- |
| Thank-You Messages | 30 |
| Welcome Messages | 45 |