---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e03d8230866e3b0a4dd56c2c4b87a169992e1d6bbb12b68591a2acc64f43c3a
title: Sample AMPscript Templates for Batch Personalization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/sample-templates/batch-persnl-sample-templates.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/batch-persnl-sample-templates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f4afeeb8b214b856c3e7355812f812f589c492b33d6f007b20e9d574337eac6
products:
  - Salesforce Personalization
---
# Sample AMPscript Templates for Batch Personalization

After activating batch personalization decision data to Marketing Cloud Engagement (MCE), you can use AMPscript to pull decision data into MCE messages. For information about how to use AMPscript in MCE, see [AMPscript for Marketing Cloud Engagement](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/guide).

The data included in a batch personalization output depends on the response template linked to the personalization point that’s evaluated in a batch personalization.

You can extend the sample templates provided here to suit your data configuration. However, keep in mind that the API names of the item attributes differ depending on your data space or the naming convention if they're custom fields.

## Sample AMPscript Template for Article Recommendations

The sample template is curated based on a personalization point with these configuration.

| SAMPLE CONFIGURATION             |                                                                             |
| -------------------------------- | :-------------------------------------------------------------------------- |
| Type                             | Recommendations                                                             |
| Object being recommended         | Knowledge Article Version                                                   |
| Items returned                   | 4                                                                           |
| Response template configuration: |                                                                             |
| Personalization attributes       | Recs_Header                                                                 |
| Item attributes                  | ssot\_\_Id\_\_c ssot\_\_Name\_\_c ssot\_\_ExternalURL\_\_c ssot\_\_URL\_\_c |

```text
%%[
    /* Get JSON data from the Sendable Data Extension */

    SET @data = AttributeValue("ActivationData")

    /* Get a list of personalization attributes */

    SET @attrRows = BuildRowsetFromJSON(@data, "$.['attributes'][*]", true)

    /* Get a list of recommended items */

    SET @recRows = BuildRowsetFromJSON(@data, "$.['data'][*]", true)

    /* Get a value of a "Recs_Header" personalization attribute */

    FOR @i = 1 TO RowCount(@attrRows) DO
        IF Field(Row(@attrRows, @i), "name") == "Recs_Header" THEN
            SET @RECS_HEADER = Field(Row(@attrRows, @i), "value")
        ENDIF
    NEXT @i
]%%

<div style="max-height: 100%; max-width: 600px; position: relative; overflow: hidden; margin: 20px auto; text-align: center;">
    <div style="display: table; width: 100%; max-height: 100%;">

    <h1>%%=V(@RECS_HEADER)=%%</h1>

    %%[

    /* Loop through each recommended item, extract its details and render HTML */

    FOR @i = 1 TO RowCount(@recRows) DO
        SET @ID = Field(Row(@recRows, @i), "ssot__Id__c")
        SET @IMAGE = Field(Row(@recRows, @i), "ssot__ExternalURL__c")
        SET @NAME = Field(Row(@recRows, @i), "ssot__Name__c")
        SET @URL = Field(Row(@recRows, @i), "ssot__URL__c")
    ]%%

    <span style="display: inline-block; margin-top: 10px;">
        <a href="%%=RedirectTo(@URL)=%%" style="display: block; width: 300px; overflow: hidden;">
            <img src="%%=V(@IMAGE)=%%" style="border: 0; width: 90%; margin: 10px;">
        </a>
        <div style="padding: 0px; margin: 0px; width: 300px; overflow: hidden;">
            <h3 style="padding: 0px; margin: 10px; font-size: 16px; line-height: 20px; height: 40px; overflow: hidden;">
                %%=V(@NAME)=%%
            </h3>
        </div>
    </span>

    %%[ NEXT @i ]%%

    </div>
</div>
```

## Sample AMPscript Template for Product Recommendations

The sample template is curated based on a personalization point with these configuration.

| SAMPLE CONFIGURATION             |                                                                                                                                                                                                                                                                                    |
| -------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Type                             | Recommendations                                                                                                                                                                                                                                                                    |
| Object being recommended         | Goods Product                                                                                                                                                                                                                                                                      |
| Items returned                   | 4                                                                                                                                                                                                                                                                                  |
| Response template configuration: |                                                                                                                                                                                                                                                                                    |
| Personalization attributes       | Recs_Header                                                                                                                                                                                                                                                                        |
| Item attributes                  | ssot\_\_Id\_\_c ssot\_\_Name\_\_c ImageURL\_\_c URL\_\_c UnitPrice\_\_c **Note**: The attributes without the `ssot` prefix are custom attributes added to the Goods Product DMO. With proper mapping, you can add custom fields to any DMO and include them in decision responses. |

```text
%%[
    /* Get JSON data from the Sendable Data Extension */

    SET @data = AttributeValue("ActivationData")

    /* Get a list of personalization attributes */

    SET @attrRows = BuildRowsetFromJSON(@data, "$.['attributes'][*]", true)

    /* Get a list of recommended items */

    SET @recRows = BuildRowsetFromJSON(@data, "$.['data'][*]", true)

    /* Get a value of a "Recs_Header" personalization attribute */

    FOR @i = 1 TO RowCount(@attrRows) DO
        IF Field(Row(@attrRows, @i), "name") == "Recs_Header" THEN
            SET @RECS_HEADER = Field(Row(@attrRows, @i), "value")
        ENDIF
    NEXT @i
]%%

<div style="max-height: 100%; max-width: 600px; position: relative; overflow: hidden; margin: 20px auto; text-align: center;">
    <div style="display: table; width: 100%; max-height: 100%;">

    <h1>%%=V(@RECS_HEADER)=%%</h1>

    %%[

    /* Loop through each recommended item, extract its details and render HTML */

    FOR @i = 1 TO RowCount(@recRows) DO
        SET @IMAGE = Field(Row(@recRows, @i), "ImageUrl__c")
        SET @NAME = Field(Row(@recRows, @i), "ssot__Name__c")
        SET @PRICE = Field(Row(@recRows, @i), "UnitPrice__c")
        SET @URL = Field(Row(@recRows, @i), "URL__c")
    ]%%

    <span style="display: inline-block; margin-top: 10px;">
        <a href="%%=RedirectTo(@URL)=%%" style="display: block; width: 300px; overflow: hidden;">
            <img src="%%=V(@IMAGE)=%%" style="border: 0; width: 90%; margin: 10px;">
        </a>
        <div style="padding: 0px; margin: 0px; width: 300px; overflow: hidden;">
            <h3 style="padding: 0px; margin: 10px; font-size: 16px; line-height: 20px; height: 40px; overflow: hidden;">
                %%=V(@NAME)=%%
            </h3>
            <p style="padding: 0px; margin: 10px; font-size: 14px;">
                Price: %%=FormatCurrency(@PRICE, "en-US")=%%
            </p>
        </div>
    </span>

    %%[ NEXT @i ]%%

    </div>
</div>
```
