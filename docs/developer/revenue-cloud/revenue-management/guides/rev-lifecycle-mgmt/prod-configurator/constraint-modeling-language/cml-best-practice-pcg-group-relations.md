---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 595ce21a692bf50e92c491aaa201f270b61b30ead5f9a78580ba601c246f5caa
title: "PCG Group Relations: Follow Order in Constraints"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-best-practice-pcg-group-relations.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-pcg-group-relations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efd4cc8f857c0e68e7c1e506594737c2d88744da2ac195e4c648c7bf5dd03b64
products:
  - Revenue Cloud
---

# PCG Group Relations: Follow Order in Constraints

Order the Product Component Group (PCG) group relations in the way they appear in the constraints.

Order the Product Component Group (PCG) group relations in the way they appear in the constraints. Specify the groups used in the LHS of the constraints first, followed by those in the RHS.

In this example, the order of PCG groups is incorrect as `Test1Group` is part of the LHS and should be declared first.


```nolang
type TestParent : LineItem {
    Test2Group test2group;

    Test1Group test1group;

    constraint(test1group.testchild1[TestChild1] > 0 -> test2group.testchild2[TestChild2] == test1group.testchild1[TestChild1]);

}
```

This example shows the correct order of PCG groups, where `Test1Group` is declared first because it is part of the LHS.


```nolang
type Test20260204Parent : LineItem {

    Test1Group test1group;
    Test2Group test2group;

    constraint(test1group.testchild1[TestChild1] > 0 -> test2group.testchild2[TestChild2] == test1group.testchild1[TestChild1]);

}
```

