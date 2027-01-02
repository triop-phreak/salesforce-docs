---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5dd2e3609a7c710c878d20fbe103921f90adc61866bce3631d6460924e3a6c7f
title: Result Detail XML Processing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/async_guide_result_xml_processing.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/async_guide_result_xml_processing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca8836428a3686d369939fa0ba294c9c3e6826a94cfc2e459263305b883f981f
products:
  - Marketing Cloud Engagement
---
# Result Detail XML Processing

When serializing the large ResultDetailXML response, set the maximum size of the TextMessageEncodingBindingElement to 2147483647.



```cs
TextMessageEncodingBindingElement txelement = new TextMessageEncodingBindingElement(MessageVersion.Soap11WSAddressingAugust2004, Encoding.UTF8);
txelement.ReaderQuotas.MaxDepth = 2147483647;
txelement.ReaderQuotas.MaxStringContentLength = 2147483647;
txelement.ReaderQuotas.MaxArrayLength = 2147483647;
txelement.ReaderQuotas.MaxBytesPerRead = 2147483647;
txelement.ReaderQuotas.MaxNameTableCharCount = 2147483647;
```
