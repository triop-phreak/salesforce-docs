---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 801a1524438dbd249b63b8fc2ea0de6615e7b7bc43010afe54998cb385cd5745
title: Interaction Limitations for Dashboards
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_bindings/guides/bi-dashboard-bindings-limitations.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-limitations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3abf40ef7874a1ff1162ea587506801ab2523bb310b0a4ccc01b48f43598c32b
products:
  - CRM Analytics
---
# Interaction Limitations for Dashboards

CRM Analytics supports interactions in numerous places, but not everywhere. Review these limitations before you create any interactions.

You can bind widget properties in chart and number widgets only. You can bind all except these properties.

| Widget Type | Unsupported Widget Properties |
| ----------- | ----------------------------- |
| Number      | <ul><li>`borderEdges`</li><li>`borderWidth`</li><li>`compact`</li><li>`exploreLink`</li><li>`measureField`</li><li>`textAlignment`</li></ul> |
|Chart|<ul><li>`borderEdges`</li><li>`borderRadius`</li><li>`borderWidth`</li><li>`exploreLink`</li><li>`measureField`</li></ul> |

You can’t bind these query properties:

- `selectMode`
