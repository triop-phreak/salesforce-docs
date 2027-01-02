---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cddb36108d05ab3bb5bcc71ac0387b3b883340c405010779aeafa1fc63e99002
title: DateAdd()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/date-time/mc-ampscript-reference-date-time-date-add.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-date-time/mc-ampscript-reference-date-time-date-add.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59ff48b9b66ee842c93202331fc85af68333cbcaece30ef897f6f2ff8dddf8eb
products:
  - Marketing Cloud Engagement
---
# DateAdd()

Adds a specified time value to a date.

## Availability

<table>
  <tr>
    <td>Marketing Cloud Engagement</td>
    <td>✅ Yes</td>
  </tr>
  <tr>
    <td>Marketing Cloud Next</td>
    <td>✅ Yes</td>
  </tr>
</table>

This function became available in Marketing Cloud Next in Summer ’26.

## Syntax

```
DateAdd(date, amountToAdd, unitToAdd)
```

The `DateAdd()` function has three parameters:

- `date` (date): Required. The date to add a time value to.
- `amountToAdd` (number): Required. The time value to add to the date.
- `unitToAdd` (string): Required. The unit of the time value being added to the date. Accepted values: `Y` (years), `M` (months), `D` (days), `H` (hours), and `MI` (minutes).

## Usage

This example adds one day to the current timestamp. For the purpose of illustration, the example assumes that the current timestamp is 2023-08-05T13:41:23Z.

```
%%[
  Var @now, @later
  Set @now = Now()
  Set @later = DateAdd(@now, '1','D')
]%%
<p>The date and time one day from now will be %%=v(@later)=%%.</p>
```

The example outputs the timestamp for the specified date.

```
The date and time one day from now will be 8/6/2023 1:41:23 PM.
```
