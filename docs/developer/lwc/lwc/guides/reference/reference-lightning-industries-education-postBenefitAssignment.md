---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e76c75e2cd09cdbf881de25e111e471d03989854756c0d38f5bc7be76e2c222
title: postBenefitAssignment(benefitAssignmentId, providerId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-lightning-industries-education-postBenefitAssignment.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-industries-education-postBenefitAssignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 485d181f1f04750445c0864b9c63d4c7cacd7b018d69e85434289e91266d9896
products:
  - Salesforce Platform
---
# `postBenefitAssignment(benefitAssignmentId, providerId)`

Updates Benefit Assignment records with Provider lookup, and creates Contact Contact Relationship and Party Role Relationship records for Mentoring participants.

## Syntax

```javascript
import { postBenefitAssignment } from 'lightning/industriesEducationPublicApi';

postBenefitAssignment({ benefitAssignmentId: string, providerId: string }): Promise<MentoringBenefitAssignment>
```

## Parameters

| Parameter Name        | Type   | Description                                                                    | Required?                               |
| --------------------- | ------ | ------------------------------------------------------------------------------ | --------------------------------------- |
| `benefitAssignmentId` | String | The ID of the benefit assignment record.                                       | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `providerId`          | String | The ID of the provider offering that's associated with the benefit assignment. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

A Promise object that resolves with the [MentoringBenefitAssignment](https://developer.salesforce.com/docs/atlas.en-us.edu_cloud_dev_guide.meta/edu_cloud_dev_guide/connect_responses_mentoring_benefit_assignment_details.htm) response.

## Usage

Call this function to update Benefit Assignment records with Provider lookup, and to create Contact Contact Relationship and Party Role Relationship records for Mentoring participants.

This example calls `postBenefitAssignment()` based on a Benefit Assignment ID and a Provider Offering ID. Replace the IDs with your own.

```javascript
import { LightningElement, api } from "lwc";
import { postBenefitAssignment } from "lightning/industriesEducationPublicApi";

export default class MentoringPostBenefitAssignment extends LightningElement {
  results;
  error;

  async callPostBenefitAssignment() {
    await postBenefitAssignment({
      benefitAssignmentId: "000000000000000000",
      providerId: "000000000000000000",
    })
      .then((response) => {
        this.results = response;
      })
      .catch((e) => {
        this.error = e;
      });
  }

  connectedCallback() {
    this.callPostBenefitAssignment();
  }

  @api
  getWiredData() {
    return this.results;
  }

  @api
  getWiredError() {
    return this.error;
  }

  @api
  clearWiredData() {
    this.results = undefined;
  }

  get wireResults() {
    return this.results || this.error;
  }

  get wireDataString() {
    return this.wireResults ? JSON.stringify(this.wireResults, null, 2) : "";
  }
}
```

This component displays the response of the `postBenefitAssignment()` call.


```html
<template>
   <template if:true={wireResults}>
       <div>Wire data retrieved</div>
       <div class="scroller">
           <pre>{wireDataString}</pre>
       </div>
   </template>
</template>

```

**note:** For TypeScript users, the type definition for this module is provided by the [`@salesforce/lightning-types`](https://www.npmjs.com/package/@salesforce/lightning-types) npm package.


**See Also**

- [Get Started with Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.EC_Get_Started.htm&type=5)
