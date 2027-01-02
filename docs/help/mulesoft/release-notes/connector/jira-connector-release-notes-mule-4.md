---
product: Release Notes
version: master
---

# Jira Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Jira (Jira Connector) gives you access to the Jira APIs. This connector
exposes the most commonly used operations provided by the Jira API.

Guide: [Jira Connector User Guide](../../jira-connector/latest/)

## 1.2.19

**December 17, 2026**

### What’s New

- This release includes internal improvements for code quality and performance.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr><tr><td><p><strong>Jira Cloud API</strong></p></td><td><div><div><p>3.0.1</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The <code>jackson-core</code> and <code>jackson-databind</code> libraries are upgraded to version 2.23.1.</p></td><td><p>W-25191793, W-25299364</p></td></tr></tbody></table>

## 1.2.18

**December 13, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr><tr><td><p><strong>Jira Cloud API</strong></p></td><td><div><div><p>3.0.1</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson-core</code> and <code>jackson-databind</code> libraries are upgraded to version 2.23.0.</p></li><li><p>The Guava library is upgraded to version 33.8.0-jre.</p></li><li><p>The Apache Commons Collections library is upgraded to version 4.6.0.</p></li><li><p>The Log4j library is excluded as a transitive dependency of the connector.</p></li></ul></div></div></td><td><p>W-24135038, W-24602319, W-24922149</p></td></tr></tbody></table>

## 1.2.17

**July 8, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr><tr><td><p><strong>Jira Cloud API</strong></p></td><td><div><div><p>3.0.1</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>jackson-core</code> library is upgraded to version 2.22.0.</p></li><li><p>The <code>jackson-databind</code> library is upgraded to version 2.22.0.</p></li></ul></div></div></td><td><p>W-21919325, W-23136397</p></td></tr></tbody></table>

## 1.2.16

**February 28, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr><tr><td><p><strong>Jira Cloud API</strong></p></td><td><div><div><p>3.0.1</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>On new issue trigger</strong> and <strong>On new and updated issue trigger</strong> sources now correctly update the watermark when multiple records share the same minute-level timestamp. The connector now uses cursor-based pagination to retrieve all records for a specific watermark before updating the watermark value. This prevents duplicate record retrieval and resolves issues where flows enter an indefinite waiting state.</p></div></div></td><td><p>W-21090825</p></td></tr></tbody></table>

## 1.2.15

**January 21, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr><tr><td><p><strong>Jira Cloud API</strong></p></td><td><div><div><p>3.0.1</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The <code>commons-lang3</code> library is upgraded to version 3.18.0.</p></li><li><p>The <code>commons-collections</code> library is upgraded to version 4.5.0.</p></li></ul></div></div></td><td><p>W-20894512</p></td></tr></tbody></table>

## 1.2.14

**November 19, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr><tr><td><p><strong>Jira Cloud API</strong></p></td><td><div><div><p>3.0.1</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The connector now correctly updates the watermark for the <strong>On new and updated issue trigger</strong> and <strong>On new issue trigger</strong> sources, and ensures to capture all subsequent new and updated issues.</p></td><td><p>W-20186115</p></td></tr></tbody></table>

## 1.2.13

**October 2, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr><tr><td><p><strong>Jira Cloud API</strong></p></td><td><div><div><p>3.0.1</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The overall stability and performance of the connector are improved.</p></td><td><p>W-19586865</p></td></tr></tbody></table>

## 1.2.12

**September 14, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr><tr><td><p><strong>Jira Cloud API</strong></p></td><td><div><div><p>3.0.1</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The <strong>Evaluate Jira Expression</strong> operation now uses the <code>/rest/api/3/expression/evaluate</code> endpoint instead of the <code>/rest/api/3/expression/eval</code> endpoint.</p></td><td><p>W-19470768</p></td></tr><tr><td><p>The <strong>Search For Issues Using Jql Post</strong>, <strong>(Deprecated) Search For Issues Using JQL</strong>, and <strong>Search For Issues Using JQL (Paginated)</strong> operations now use the <code>/rest/api/3/search/jql</code> endpoint instead of the <code>/rest/api/3/search</code> endpoint.</p></td><td><p>W-19470768</p></td></tr><tr><td><p>The <strong>Search For Issues Using JQL (Paginated)</strong> operation now uses marker-based pagination for its pagination strategy. This also means that the <strong>Start At</strong> field is deprecated and is not used for pagination.</p></td><td><p>W-19470768</p></td></tr></tbody></table>

## 1.2.11

**February 29, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr><tr><td><p><strong>Jira Cloud API</strong></p></td><td><div><div><p>3.0.1</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>You can now install Jira Connector in Anypoint Studio as intended.</p></td><td><p>W-15070963</p></td></tr></tbody></table>

## 1.2.10

**February 15, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr><tr><td><p><strong>Jira Cloud API</strong></p></td><td><div><div><p>3.0.1</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The overall stability and performance of the connector are improved.</p></td><td><p>W-14762371</p></td></tr></tbody></table>

## 1.2.9

**January 17, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8, 11, and 17</p></div></div></td></tr><tr><td><p><strong>Jira Cloud API</strong></p></td><td><div><div><p>3.0.1</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The source’s watermark now uses the expected DateTime format and timezone for consistency.</p></div></div></td><td><div><div><p>W-14762371</p></div></div></td></tr></tbody></table>

## 1.2.8

**August 25, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>OpenJDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr><tr><td><p><strong>Jira Cloud API</strong></p></td><td><div><div><p>3.0.1</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The overall stability and performance of the connector are improved.</p></div></div></td><td><div><div><p>W-13632302</p></div></div></td></tr></tbody></table>

## 1.2.7

**July 27, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr><tr><td><p><strong>Jira Cloud API</strong></p></td><td><div><div><p>3.0.1</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connection no longer fails when the <strong>Domain URL</strong> ends with <code>/</code> or whitespaces.</p></div></div></td><td><div><div><p>W-13664733</p></div></div></td></tr></tbody></table>

## 1.2.6

**June 26, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr><tr><td><p><strong>Jira Cloud API</strong></p></td><td><div><div><p>3.0.1</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The overall stability and performance of the connector are improved.</p></div></div></td><td><div><div><p>W-13498207</p></div></div></td></tr></tbody></table>

## 1.2.5

**May 15, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr><tr><td><p><strong>Jira Cloud API</strong></p></td><td><div><div><p>3.0.1</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The exception message is now more clear when there is an invalid organization site URL.</p></div></div></td><td><div><div><p>W-13143023</p></div></div></td></tr></tbody></table>

## 1.2.4

**April 3, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr><tr><td><p><strong>Jira Cloud API</strong></p></td><td><div><div><p>3.0.1</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The overall stability and performance of the connector are improved.</p></div></div></td><td><div><div><p>W-12270412</p></div></div></td></tr></tbody></table>

## 1.2.3

**March 2, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr><tr><td><p><strong>Jira Cloud API</strong></p></td><td><div><div><p>3.0.1</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The overall stability and performance of the connector are improved.</p></div></div></td><td><div><div><p>W-12270412</p></div></div></td></tr></tbody></table>

## 1.2.2

**January 31, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr><tr><td><p><strong>Jira Cloud API</strong></p></td><td><div><div><p>3.0.1</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The metadata output for the <code>labels</code> property now returns an array of strings instead of an array of empty objects.</p></div></div></td><td><div><div><p>W-11899482</p></div></div></td></tr></tbody></table>

## 1.2.1

**December 13, 2022**

### What’s New

- The com.fasterxml.jackson.core library is upgraded to version 2.14.1.

- The org.apache.commons-text library is upgraded to version 1.10.0.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr><tr><td><p><strong>Jira Cloud API</strong></p></td><td><div><div><p>3.0.1</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The com.fasterxml.jackson.core library is upgraded to version 2.14.1 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-11933499</p></div></div></td></tr><tr><td><div><div><p>The org.apache.commons-text library is upgraded to version 1.10.0 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-12004679</p></div></div></td></tr></tbody></table>

## 1.2.0

**October 28, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr><tr><td><p><strong>Jira Cloud API</strong></p></td><td><div><div><p>3.0.1</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Optimized the connector to improve its overall stability and performance.</p></div></div></td><td><div><div><p>W-11924747</p></div></div></td></tr></tbody></table>

## 1.1.16

**June 15, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr><tr><td><p><strong>Jira Cloud API</strong></p></td><td><div><div><p>3.0.1</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Add Attachment</strong> operation no longer returns a <code>200</code> OK status when an attachment is not created in the Jira board.</p></div></div></td><td><div><div><p>W-11260419</p></div></div></td></tr></tbody></table>

## 1.1.15

**May 19, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Optimized the connector to improve its overall stability and performance.</p></div></div></td><td><div><div><p>W-11107531</p></div></div></td></tr></tbody></table>

## 1.1.14

**May 18, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>In the Basic Auth Connection Provider, the new <strong>API Token</strong> field replaces the <strong>Password</strong> field since the <strong>Password</strong> field is deprecated by Atlassian.</p></div></div></td><td><div><div><p>W-10894621</p></div></div></td></tr></tbody></table>

## 1.1.13

**April 28, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Optimized the connector to improve its overall stability and performance.</p></div></div></td><td><div><div><p>W-10934109</p></div></div></td></tr></tbody></table>

## 1.1.12

**April 26, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Optimized the connector to improve its overall stability and performance.</p></div></div></td><td><div><div><p>W-11037529</p></div></div></td></tr></tbody></table>

## 1.1.11

**April 11, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Fixed reported security vulnerabilities by upgrading the Jackson Databind library from <code>com.fasterxml.jackson.core:jackson-databind:2.13.1</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.2</code>.</p></div></div></td><td><div><div><p>W-10920454</p></div></div></td></tr></tbody></table>

## 1.1.10

**April 7, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Fixed reported security vulnerabilities by upgrading the Jackson Databind library from <code>com.fasterxml.jackson.core:jackson-databind:2.13.1</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.2</code>.</p></div></div></td><td><div><div><p>W-10920454</p></div></div></td></tr></tbody></table>

## 1.1.9

**March 22, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>There were missing quotes in JQL for the <strong>Issue Type</strong> used in sources.</p></div></div></td><td><div><div><p>W-10830185</p></div></div></td></tr></tbody></table>

## 1.1.8

**January 10, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Upgraded library dependencies.</p></div></div></td><td><div><div><p>CONN-9853</p></div></div></td></tr></tbody></table>

## 1.1.7

**December 21, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Upgraded library dependencies.</p></div></div></td><td><div><div><p>CONN-9629</p></div></div></td></tr></tbody></table>

## 1.1.6

**December 14, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Upgraded library dependencies.</p></div></div></td><td><div><div><p>CONN-9566</p></div></div></td></tr></tbody></table>

## 1.1.5

**December 1, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Optimized the connector to improve its overall stability and performance.</p></div></div></td><td><div><div><p>COCN-753</p></div></div></td></tr></tbody></table>

## 1.1.4

**November 3, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

- Optimized the connector to improve its overall stability and performance.

## 1.1.3

**August 18, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

- Optimized the connector to improve its overall stability and performance.

## 1.1.2

**July 21, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Fixed Issues

- Optimized the connector to improve its overall stability and performance.

## 1.1.1

**July 8, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### New Features

- Updated the Apache Commons Collections library.

### Fixed Issues

- The connector did not show standard fields for input or output metadata. (CONN-8324)

- The **On updated issue trigger** used a hard-coded date.

## 1.1.0

**July 1, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### New Features

- Add the **On New Issue Trigger** and **On Updated Issue Trigger** sources.

### Fixed Issues

- Deprecated the **Search For Issues Using Jql** operation and added the **Search For Issues Using
  Jql** operation with pagination. (CONN-8149)

## 1.0.0

**March 19, 2021**

New connector.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.2.1 and later</p></div></div></td></tr><tr><td><p><strong>Open JDK</strong></p></td><td><div><div><p>8 and 11</p></div></div></td></tr></tbody></table>

### Features

For a list of supported configurations and operations, see the Jira Connector Reference Guide.

### Fixed in This Release

Not applicable.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
