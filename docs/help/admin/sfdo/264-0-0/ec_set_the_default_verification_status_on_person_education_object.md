---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 701f218c3189d7b2a61ca82c6aea28a57cc2061a12dd62a10e62018d1d8d11b3
title: Set the Default Verification Status on Person Education Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_the_default_verification_status_on_person_education_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_the_default_verification_status_on_person_education_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3e5de79aae15fd2750e167ab9ef47b8b90c6f19c6cf6094a2d714509080e35e
description: Create a flow to set a default value on the Person Education object's Verification Status field when anyone creates a Person Education record without a value in that field.
products:
  - Education
release: "264"
---
# Set the Default Verification Status on Person Education Object

Create a flow to set a default value on the Person Education object's Verification Status field when anyone creates a Person Education record without a value in that field.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

Because applicants don't have Write access to the Person Education object, this flow is necessary to ensure that the Person Education record has the status of Not Verified.

![Diagram showing the flow to set the default verification status on Person Education object.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/verification_status_person_education_flow.png)

## Flow Element Details

 
| Flow Element | What Does It Do? |
| --- | --- |
| Start | The creation of a person education record that has no value in the Verification Status field triggers the flow. |
| Set Default Verification Status | Sets the value of the Verification Status field to Not Verified. |

See Also:

- [Flow Builder](https://help.salesforce.com/s/articleview?id=platform.flow.htm&type=5)