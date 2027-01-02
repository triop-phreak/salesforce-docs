---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7dcbddaf25bc76fb2ee863f1add0b53e27cb249fd1842cb92d84dcb8755bb08
title: Configure Email Notifications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dataloader/dataloader-help/guides/email-notifications.md
canonical_url: https://developer.salesforce.com/docs/platform/dataloader/guide/email-notifications.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61514ee82633933dd6a9180abf2db1c06095ffad289606ddc88223b687a24ad2
products:
  - MuleSoft
---
# Configure Email Notifications

Configure email notifications on Dataloader from MuleSoft tasks to receive results when a task runs. Add one or more recipients in the To field and CC addresses for additional copies.

## Turn on Email Results in the Wizard

1. Create an [import task](https://developer.salesforce.com/docs/platform/dataloader/guide/import-data.md), [export task](https://developer.salesforce.com/docs/platform/dataloader/guide/export-data.md), or [delete task](https://developer.salesforce.com/docs/platform/dataloader/guide/delete-data.md) as usual.

2. On the last step of the wizard, turn on email results by selecting **Send me the results via e-mail**.

3. Enter the To and CC recipient addresses.

   ![Run step with Send me the results via e-mail enabled and To and CC fields.](https://developer.salesforce.com/docs/media/email-notifications-settings.png '{"class": "image-framed image-md"}')

**note:** When using the included edition of Dataloader from MuleSoft, only one task can send email notifications. [Dataloader.io Professional and Enterprise editions](https://dataloader.io/pricing) support email notifications on an unlimited number of tasks.

## See Also

- [Schedule Tasks](https://developer.salesforce.com/docs/platform/dataloader/guide/schedule-tasks.md)
