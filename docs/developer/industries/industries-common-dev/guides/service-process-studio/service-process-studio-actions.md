---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e87f3699b49608268b457a3c09cc4248b32f832fda05737e037020d14b94a1d
title: Service Process Studio Invocable Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/service-process-studio/service-process-studio-actions.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/service-process-studio-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57ac845cbd38aa2882deb53ef2b6e3b889d83f200ca44b54f6fb93e1c117b70c
products:
  - Industry Solutions
---

# Service Process Studio Invocable Actions

Use actions to invoke Service Process Studio actions in a flow.

**note:** You can also use the Invocable namespace, which contains the classes and methods required to invoke the Service Process Studio invocable actions from Apex. See [Invocable Namespace](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Invocable.htm).

- **[Integration Definition Actions](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/actions-obj-integration-definition.md)**

  Perform the asynchronous operation configured in an Integration Definition without blocking the invoking flow. The results of the asynchronous operation are published in a platform event. The calling flow can wait for the Platform Event using a pause step if required. The asynchronous operation is typically an API call.
