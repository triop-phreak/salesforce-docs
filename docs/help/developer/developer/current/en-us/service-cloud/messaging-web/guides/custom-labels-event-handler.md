---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0180307dd4781ef81844cce1a39c622dea02676836568236cc41258067d4a34c
title: Use an Event Handler to Reference Enhanced Web Chat Custom Labels
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-web/guides/custom-labels-event-handler.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-web/guide/custom-labels-event-handler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4563d6ebc96672078b357d52b34a729ebec82594243f4a0fc9393cfaeef1a62
products:
  - Digital Engagement
---
# Use an Event Handler to Reference Enhanced Web Chat Custom Labels

1. From Setup, enter _Deployment_, and then select **Embedded Service Deployments**.
2. To the right of your deployment’s name, click the downward arrow, and then select **View**.
3. In the Custom Labels section, select **Edit Custom Labels**, and then create your translated labels.
4. Access the label framework for your deployment by using `this.configuration.standardLabels` for default text and translations or `this.configuration.customLabels` for custom labels created in the Custom Labels page.
