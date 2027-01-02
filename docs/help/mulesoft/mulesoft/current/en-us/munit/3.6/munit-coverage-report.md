---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 89e0b543ef57021f23727e2c96fe402c3a9b10fc37d9e314a1a3c7640dd75c42
title: Coverage
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/munit/3.6/munit-coverage-report.md
canonical_url: https://docs.mulesoft.com/munit/3.6/munit-coverage-report
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e80ef8e1a86edb02d23c5a6ea163c460b103c4f7b4e3ec6d5592f44bfc0020b2
description: MuleSoft Documentation Site
products:
  - MUnit
release: "3.6"
latest: false
---
---
product: MUnit
version: 3.6
---

# Coverage

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

![logo acb active](/mulesoft/current/en-us/_/img/icons/anypoint-code-builder.svg "Anypoint Code Builder")Anypoint Code
Builder

![logo studio active](/mulesoft/current/en-us/_/img/icons/studio.svg "Anypoint Studio")Anypoint Studio

The MUnit Coverage feature provides a measurement of how much of a Mule application has been
executed by a set of MUnit tests by counting the amount of event processors executed. This allows
you to obtain a quality standard for your application, and provides metrics for:

- Application overall coverage: An average of the items below.

- Resource coverage: Refers to each Mule configuration file under src/main/mule.

- Flow coverage: Refers to any of the following components: Flows, Sub-flows, and Batch jobs.

Coverage report runs only for EE edition runtimes. If your application has a `requiredProduct` of a
Mule CE runtime you will see the following message: **Coverage is a EE only feature and you’ve
selected to run over CE**. To run against an EE runtime see
[Specifying the Runtime Product](https://docs.mulesoft.com/munit/3.6/munit-maven-plugin#specify-runtime-product).

The following is a coverage report sample in JSON format.  
Use the code callouts below to understand each field in the report:

MUnit Coverage - sample JSON report

```json
{
  "coverage": 75.0, (1)
  "requiredApplicationCoverage": 40.0, (2)
  "requiredResourceCoverage": 30.0,    (2)
  "requiredFlowCoverage": 25.0,        (2)
  "flowCount": 3,             (3)
  "processorCount": 4,        (4)
  "coveredProcessorCount": 3, (5)
  "files": [ {
    "name": "file1.xml", (6)
    "flowCount": 1,      (7)
    "coverage": 100.0,   (8)
    "processorCount": 2, (9)
    "weight": 50.0,     (10)
    "flows": [ {
      "name": "file1Flow1", (11)
      "type": "FLOW",       (12)
      "coverage": 100.0,    (13)
      "messageProcessorCount": 2, (14)
      "coveredProcessorCount": 2, (15)
      "lines": [ { (16)
        "lineNumber": 11,
        "covered": true
      }, {
        "lineNumber": 12,
        "covered": true
      } ]
    } ]
  }, {
    "name": "file2.xml",
    "flowCount": 2,
    "coverage": 50.0,
    "processorCount": 2,
    "weight": 50.0,
    "flows": [ {
      "name": "file2Flow2",
      "type": "SCOPE",
      "coverage": 100.0,
      "messageProcessorCount": 1,
      "coveredProcessorCount": 1,
      "lines": [ {
        "lineNumber": 10,
        "covered": true
      } ]
    }, {
      "name": "file2Flow1",
      "type": "SCOPE",
      "coverage": 0.0,
      "messageProcessorCount": 1,
      "coveredProcessorCount": 0,
      "lines": [  {
        "lineNumber": 7,
        "covered": false
      } ]
    } ]
  } ]
}
```

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>Coverage percentage of the whole application.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>Required coverages for application, resources, and flows. If not configured, they default to -1.</td></tr><tr><td><i data-value="3"></i><b>3</b></td><td>Amount of flows in the application.</td></tr><tr><td><i data-value="4"></i><b>4</b></td><td>Amount of event processors in the application.</td></tr><tr><td><i data-value="5"></i><b>5</b></td><td>Amount of covered event processors.</td></tr><tr><td><i data-value="6"></i><b>6</b></td><td>Name of that file.</td></tr><tr><td><i data-value="7"></i><b>7</b></td><td>Amount of flows in that file.</td></tr><tr><td><i data-value="8"></i><b>8</b></td><td>Coverage percentage of that file.</td></tr><tr><td><i data-value="9"></i><b>9</b></td><td>Amount of event processors in that file.</td></tr><tr><td><i data-value="10"></i><b>10</b></td><td>Contribution of that file to the coverage percentage of the whole application.</td></tr><tr><td><i data-value="11"></i><b>11</b></td><td>Name of the flow.</td></tr><tr><td><i data-value="12"></i><b>12</b></td><td>Type of the top level element.<br>Other type of top level element in coverage is error-handler.</td></tr><tr><td><i data-value="13"></i><b>13</b></td><td>Coverage percentage of that flow.</td></tr><tr><td><i data-value="14"></i><b>14</b></td><td>Amount of event processors in that flow.</td></tr><tr><td><i data-value="15"></i><b>15</b></td><td>Amount of event processors covered in that flow.</td></tr><tr><td><i data-value="16"></i><b>16</b></td><td>XML line numbers containing event processors in that file, and whether they were covered or not.</td></tr></tbody></table>

## See Also

- [Coverage in Maven](https://docs.mulesoft.com/munit/3.6/coverage-maven-concept)
