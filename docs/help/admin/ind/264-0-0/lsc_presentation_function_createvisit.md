---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52887cee62140b6d50020e3465eed9f5f8b20f5925767dbc5f512ee0478a3e55
title: createVisit Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_presentation_function_createvisit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_createvisit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af5750fb3925fdb967b5d6113e092d32f0eccfcc1f87e9978feb294ec66b4223
description: Creates a visit for the selected attendees and returns the result to the specified callback method. Salesforce applies all configured visit validations to the created visit.
products:
  - Life Sciences
release: "264"
---
# createVisit Function

Creates a visit for the selected attendees and returns the result to the specified callback method. Salesforce applies all configured visit validations to the created visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_tip.png)

Tip We recommend invoking this function only one time per presentation session.

## Syntax

```
PresentationPlayer.createVisit(callbackMethod)
```

## Arguments

 
| Argument | Description |
| --- | --- |
| `callbackMethod` | The name of the JavaScript method that receives the results of the operation. |

## Returns

This method returns JSON that contains the ID of the parent visit, for example:

```
{"state":"success", "id": "<parent_visit_uid>"}
```

## Usage

When this function is called during a presentation and a visit is created successfully:

- Users can select the Visit button in the presentation player menu to open the visit. All presentation metrics that are tracked during the session are linked to the visit.
- If no attendees were selected before the visit was created, the account field on the visit is blank.
- Product restrictions and presentation targeting apply to the new visit.
- These records are related to the new visit.
    - Provider visit
    - Provider visit product detailing
    - Provider visit detailing product message
    - Presentation forum
    - Presentation click stream entry

## Limitations

- The `createVisit` function doesn’t populate the new visit’s details into Mustache variables that reference visits.
- Don’t use the `upsert` function to create visits.

## Example

```
<body>
              <input id="name" style="color: black;">
              <input id="customField" style="color: black;">
              <a href="javascript:createVisit();">Create Visit</a>
      </body>
      <script type="text/javascript">
              function createVisit() {
                      PresentationPlayer.createVisit('callbackMethod');
              }
              function callbackMethod(data) {
                      console.log(data);
                      PresentationPlayer.alert(JSON.stringify(data));
              }
      </script>
```

## Errors

This function returns errors when:

- Validation rules fail.
- A visit was already created during the presentation session. In this case, the function returns the ID of the visit that was created previously in JSON format.
- The presentation player is opened for an existing visit. In this case, the function returns the ID of the visit that was created previously in JSON format.
- The presentation player is opened in a context that’s unrelated to the visit.

This example is an error result in JSON format.

```
{"state":"error", "errorMessage": "<error>", "id": "<optional_id_of_previously_created_visit>"}
```