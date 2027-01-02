---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 69b46bb8fb4f5d1e1f48ba1a267bf775bbe79295689fc65a1ff085ff36d76536
title: MUnit Coverage Reports in Anypoint Studio
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/coverage-studio-concept.md
canonical_url: https://docs.mulesoft.com/studio/coverage-studio-concept
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9965cad7a62d2ccea27d7efe37bd9ebf146ac41422b3ca226392415aba55eb2a
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
---
product: Studio
---

# MUnit Coverage Reports in Anypoint Studio

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Run a coverage report from Anypoint Studio to obtain detailed insights of the effectiveness of MUnit
tests on your Mule applications.

The following configurations apply when you execute your MUnit tests in Studio. They don’t apply
when running tests from Maven in a CI/CD environment. To run coverage reports from Maven, see
[Configure MUnit Coverage in Maven](https://docs.mulesoft.com/munit/latest/coverage-maven-concept).

## Enable Coverage Reports in Anypoint Studio

To see which flows, and which percentage of event processors in those flows the test covers, click
the **Coverage** button:

![MUnit Coverage tab highlighted in the MUnit section](/mulesoft/current/en-us/studio/_images/using-munit-coverage-in-anypoint-studio.png)

The **Overall coverage** value represents the percentage of Mule application event processors that
the MUnit test executes.

Click **Generate Report** to get the report that details the flows and event processors in the Mule
configuration files included in the MUnit test.

![Files included in the report highlighted](/mulesoft/current/en-us/studio/_images/munit-coverage-report-in-anypoint-studio.png)

<table><colgroup><col> <col></colgroup><thead><tr><th>Column</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><strong>Resource</strong></p></div></div></td><td><div><div><p>Name of the Mule configuration file</p></div></div></td></tr><tr><td><div><div><p><strong>Containers</strong></p></div></div></td><td><div><div><p>Number of flows in the Mule configuration file</p></div></div></td></tr><tr><td><div><div><p><strong>Weight</strong></p></div></div></td><td><div><div><p>Proportion of event processors within the Mule configuration file compared to the total number of event processors across all configuration files</p></div></div></td></tr><tr><td><div><div><p><strong>Coverage</strong></p></div></div></td><td><div><div><p>Percentage of event processors in the Mule configuration file that the MUnit test executes</p></div></div></td></tr></tbody></table>

Additionally, you can click on each **Resource** to get a more specific and granular report of the
Event Processors executed in that resource:

![MUnit Coverage Report with the Granular report highlighted](/mulesoft/current/en-us/studio/_images/munit-granular-coverage-report-in-anypoint-studio.png)

<table><colgroup><col> <col></colgroup><thead><tr><th>Column</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><strong>Name</strong></p></div></div></td><td><div><div><p>Name of the container</p></div></div></td></tr><tr><td><div><div><p><strong>Type</strong></p></div></div></td><td><div><div><p>Type of the container</p></div></div></td></tr><tr><td><div><div><p><strong>Covered Processors</strong></p></div></div></td><td><div><div><p>Processors in the container executed during the MUnit test</p></div></div></td></tr><tr><td><div><div><p><strong>Processors</strong></p></div></div></td><td><div><div><p>Total amount of processors in the container</p></div></div></td></tr><tr><td><div><div><p><strong>Coverage</strong></p></div></div></td><td><div><div><p>Percentage of the event processors in the container executed in the MUnit test</p></div></div></td></tr></tbody></table>

## Disable Coverage Reports

Disable the coverage calculation from your project run configuration so you test your flow without a
coverage report.

Right-click **Package Explorer** and choose **Run As** > **Run Configurations**. Select your MUnit
run configuration file to access your suite configuration, and deselect the **Run coverage** option
in your coverage settings.

![MUnit run and Run coverage highlighted](/mulesoft/current/en-us/studio/_images/disable-munit-coverage-in-anypoint-studio.png)

## Exclude XML Files from MUnit Coverage Report

Exclude one or more XML files from an MUnit Coverage report when testing your application. For
example, exclude a third-party XML file that doesn’t comply with your quality standards to improve
your final report score.

1.  Go to the flow to change.

2.  Click **Run** > **Run Configuration**.

3.  Click the name of your project.

4.  In the **Ignored files** section, click **Add**.

    ![Add Ignored File window highlighted in the Test tab](/mulesoft/current/en-us/studio/_images/add-ignored-files.png)

5.  Type the name of the XML file to exclude from the Coverage report and click **OK**.

6.  Click **Apply** and **Run**.

## See Also

- [MUnit Coverage Report](https://docs.mulesoft.com/munit/latest/munit-coverage-report)
