---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ab709fbfc4bc956ff154617c0e6210538b75c75fbd97ac1179e9e33cd1c3444
title: JavaScript refreshGraph Method for Lightning Web Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_javascript_refreshgraph_method_for_lightning_web_components_31786.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_javascript_refreshgraph_method_for_lightning_web_components_31786.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77a33ae1eef06151d453370c70de51da2d88d9f185ed3026782a993ea96da8ae
description: If you embed a Relationship Graph in another Lightning Web Component, you can use the JavaScript refreshGraph method to refresh the Relationship Graph. For example, if another embedded Lightning Web Component lets you change data that might affect the graph, that Lightning Web Component component can refresh the graph after any such change.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# JavaScript refreshGraph Method for Lightning Web Components

If you embed a Relationship Graph in another Lightning Web Component, you can use the JavaScript refreshGraph method to refresh the Relationship Graph. For example, if another embedded Lightning Web Component lets you change data that might affect the graph, that Lightning Web Component component can refresh the graph after any such change.

For simplicity, the example here shows a Lightning Web Component with two embedded components: a Relationship Graph, and a button that invokes the refreshGraph method.

To embed a Relationship Graph, include a `namespace-graph` element in the .html file, where the namespace is `omnistudio`, `vlocity_cmt`, `vlocity_ins`, or `vlocity_ps`. For example:

```
<template>
    <lightning-button label="Refresh Graph" onclick={refreshChildGraph}> </lightning-button>
    <vlocity_ins-graph graph-type="Radial Graph" graph-id="a164W000007mHKQQA2" record-id="0014W000029eFesQAE"> </vlocity_ins-graph>
</template>
```

Call the refreshGraph method in the .js file. For example:

```
import { LightningElement } from 'lwc';
export default class rgGraphRefresh extends LightningElement {
    refreshChildGraph(){
        this.template.querySelector('vlocity_ins-graph').refreshGraph();
    }
}
```

The method signature is:

```
@api refreshGraph(hardRefresh = true) {}
```

The hardRefresh parameter is set to true by default. A soft refresh only moved nodes to their original positions. A hard refresh updates the object and template data in the graph. For a soft refresh, include `(hardRefresh = false)` in the method call.