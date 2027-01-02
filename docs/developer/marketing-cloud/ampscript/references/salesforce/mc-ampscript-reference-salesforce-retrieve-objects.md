---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc266740edb4c3ad1b202ed84e3e46759a762a8a3de7fedfedf9624168145722
title: RetrieveSalesforceObjects()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/salesforce/mc-ampscript-reference-salesforce-retrieve-objects.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-salesforce/mc-ampscript-reference-salesforce-retrieve-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fdc77b805759fa95d3f3985fa6392c299a5b1c0e94c5fdfcdab3d4caf363c9d3
products:
  - Marketing Cloud Engagement
---
# RetrieveSalesforceObjects()

Returns a rowset with the selected information from Salesforce objects that match the criteria you specify.

**important:** To use this function with Marketing Cloud Engagement, configure [Marketing Cloud Connect](https://help.salesforce.com/s/articleView?id=mktg.mc_co_marketing_cloud_connect.htm) to integrate with Sales Cloud or Service Cloud.

No additional configuration is necessary to use this function with Marketing Cloud Next.

This function returns data in a rowset. Use the `Row()` and `Field()` field functions to access individual fields. To prevent long-running functions from impacting email send performance, the resulting rowset contains a maximum of 1,000 rows.

When you call this function, it issues a SOAP request to your Salesforce org. SOAP API requests aren’t subject to the API usage limits that apply to your org.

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
RetrieveSalesforceObjects(objectName, fieldsToRetrieve,
                          queryFieldName1, queryFieldOperator1, queryFieldValue1,
                          [queryFieldName2, queryFieldOperator2, queryFieldValue2 ...])
```

The `RetrieveSalesforceObjects()` function has these parameters:

- `objectName` (string): Required. The API name of the Salesforce object to retrieve information from.
- `fieldsToRetrieve` (string): Required. A comma-separated list of fields to retrieve information from.
- `queryFieldName1` (string): Required. The name of the field to filter on.
- `queryFieldOperator1` (string): Required. The operator to use for the filter.
- `queryFieldValue1` (string): Required. The value to filter on.

You can include more queries by adding them to the end of the list of parameters. When you include multiple parameters, they’re connected with `AND` logic.

## Usage

To call this function, pass it the name of the object to retrieve data from, the fields that you want to retrieve, and at least one set of query parameters. A set of query parameters contains the name of the field to query, the operator to use, and the value to match.

```
%%[
  Var @recordData, @firstName, @lastName, @id
  Set @recordData= RetrieveSalesforceObjects("Lead", "Id,FirstName,LastName",
                                             "region", "=", "west",
                                             "AnnualRevenue", ">", "1000000")
]%%

<p>Leads:</p>
<br />

%%[
  For @counter = 1 to RowCount(@recordData) do
    Set @id = Field(Row(@recordData, @counter), "contactid")
    Set @firstName = Field(Row(@recordData, @counter), "firstname")
    Set @lastName = Field(Row(@recorddata, @counter), "lastname")
]%%

<p>Id: %%=v(@id)=%%</p>
<p>First name: %%=v(@firstName)=%%</p>
<p>Last name: %%=v(@lastName)=%%</p>
<br />

%%[ Next @counter ]%%
```

The example outputs a list of all leads in the West region that have an annual revenue value greater than 1,000,000.
