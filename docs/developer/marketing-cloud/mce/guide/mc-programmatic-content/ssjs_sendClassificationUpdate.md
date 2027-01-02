---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2af19a7d737fc1c9f497d43f179fd800c2c7e07c85f222f8d68ffdbd6251ae3e
title: Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_sendClassificationUpdate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_sendClassificationUpdate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a7b443db9b226a8fca5099015dfd6f977bdf21921f4b48bcb7809a9e1d6d8cd
products:
  - Marketing Cloud Engagement
---
# Update

## Overview

Updates the send classification and returns a status. You must provide keys for both the sender and delivery profiles to successfully update a send classification.

### Syntax

Update(1)

### Function Properties



| Ordinal | Type   |              | Description                                   |
| ------- | ------ | ------------ | --------------------------------------------- |
| **1**   | string | **Required** | Attributes from send classification to change |

## Example

This sample code updates the name attribute for the send classification with the external key mySendClassification:

    var sc = SendClassification.Init('mySendClassification');

    var updatedSC = {
        Name : "Updated Send Classification",
        SenderProfileKey : "mySPKey",
        DeliveryProfileKey : "myDPKey"
    };

    var status = sc.Update(updatedSC);
