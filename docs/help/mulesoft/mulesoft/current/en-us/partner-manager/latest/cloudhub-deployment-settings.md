---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f664185e5255903f89ddbad8697f366b19b9cfdd282fe76ad8546a6995790daf
title: Configuring CloudHub 1.0 Deployment Settings
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/partner-manager/latest/cloudhub-deployment-settings.md
canonical_url: https://docs.mulesoft.com/partner-manager/latest/cloudhub-deployment-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2e131c59511723bfc63a1ed60aa0f5b21ed35bbd7d3e1f2a2abfdd0a0a4f922c
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
---
product: Partner Manager
version: 2.x
is-latest-version: true
---

# Configuring CloudHub 1.0 Deployment Settings

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To configure settings for deploying Anypoint Partner Manager to CloudHub 1.0, access the business
unit and environment for which you want to deploy Partner Manager and then follow these steps:

1.  From the access management **Configure a Partner Manager environment** window, enter the
    following general settings:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Setting</th><th>Description</th><th>Default</th></tr></thead><tbody><tr><td><p>Deployment Target Type</p></td><td><p>Target type for your Partner Manager deployment. Select <strong>CloudHub 1.0</strong>.</p></td><td><p>CloudHub 1.0</p></td></tr><tr><td><p>Runtime Version</p></td><td><p>Mule runtime engine version to run Partner Manager applications.</p></td><td><div><div><p>4.6.0</p></div><div><div data-type="NOTE">If you select Mule runtime 4.9.0 LTS using Java 17, test your component versions and SFTP connections that rely on insecure ciphers to make sure they work as expected with Java 17.</div></div></div></td></tr><tr><td><p>Min Mule Version override</p></td><td><p>Minimum Mule runtime version required to deploy the runtime applications.</p><p>Configuring the Min Mule version enables you to apply a <a href="https://docs.mulesoft.com/mule-runtime/latest/feature-flagging#configure-feature-flags-for-a-mule-application">feature flagging</a> mechanism for Partner Manager-deployed Mule runtime applications.</p><p>If you process cXML messages with &lt;DOCTYPE&gt; tags, you must set the <code>minMuleVersion</code> to 4.5.0 or higher. If you’re migrating from an earlier version, you must perform end-to-end regression testing on your existing workflows before changing the <code>minMuleVersion</code>.</p></td><td><div><div><p>None</p></div><div><div data-type="NOTE">If you select <code>None</code>, Partner Manager defaults to using <code>4.3.0</code> as the Min Mule version.</div></div></div></td></tr><tr><td><p>Payload compression</p></td><td><p>Select not to compress the payload, always compress the payload, or adaptively compress the payload only when Anypoint MQ fails because the payload size exceeds a certain threshold.</p></td><td><p>None (not compressed)</p></td></tr><tr><td><p>CloudHub Region</p></td><td><p>Region in CloudHub to which you want to deploy Partner Manager runtime applications. You can’t change the region if active message flows are deployed to the existing region. To change the region in this case, you must undeploy the message flows. You can redeploy the message flows after you change the region.</p></td><td><p>Retrieved from the business group’s Runtime Manager setting</p></td></tr><tr><td><p>Anypoint MQ Region</p></td><td><p>This value is automatically assigned based on the specified CloudHub region and you can’t change it.</p></td><td></td></tr><tr><td><p>Automatically restart app when not responding</p></td><td><p>Directs CloudHub to automatically restart your application when the monitoring system discovers an issue.</p></td><td><p>Selected</p></td></tr><tr><td><p>Einstein enabled</p></td><td><p>Enables Einstein features in Partner Manager, such as the <a href="https://docs.mulesoft.com/partner-manager/latest/activity-message-tracking#message-summaries">message summarization</a> feature for source and target payloads.</p></td><td><p>Not selected</p></td></tr></tbody></table>

2.  Select **Applications** and enter the following application settings:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Setting</th><th>Description</th><th>Default</th></tr></thead><tbody><tr><td><p>Each B2B endpoint</p></td><td><div><div><p>Reserved CPU space, CPU space limit, and memory capacity for default Partner Manager endpoint applications. Partner Manager deploys a generic shared Mule app to the runtime for each combination of endpoint protocol and direction, receive or send.</p></div><div><div data-type="NOTE">Each custom endpoint partition deploys as an independent Mule app with its own dedicated vCore capacity, which you configure in <strong>&lt;host&gt;</strong> &gt; <strong>Global endpoint settings</strong>. See <a href="#capacity-planning">Capacity Planning with Endpoint Partitions</a>.</div></div></div></td><td><div><div><p>0.1 vCores</p></div></div></td></tr><tr><td><p>B2B API Replication Service</p></td><td><p>Reserved CPU space, CPU space limit, and memory capacity for the B2B API Replication Service.</p></td><td><p>0.2 vCores</p></td></tr><tr><td><p>B2B Document Processing Service</p></td><td><p>Reserved CPU space, CPU space limit, and memory capacity for the B2B Document Processing Service.</p></td><td><p>0.2 vCores</p></td></tr><tr><td><p>Deploy HTTP/AS2 apps to private port</p></td><td><p>Directs CloudHub to automatically deploy newly created AS2 and HTTP(S) endpoints to a private port.</p></td><td><p>Selected</p></td></tr></tbody></table>

    For help with sizing, contact your MuleSoft Account Team.

3.  Click **Save**.

## Capacity Planning with Endpoint Partitions

The vCore allocations that you configure in the **Applications** settings apply to core services and
default shared endpoint applications. If your organization uses custom
[endpoint partitions](https://docs.mulesoft.com/partner-manager/latest/endpoints#endpoint-partitions):

- Inbound SFTP and FTP partitions and outbound AS2, SFTP, FTP, and HTTP(S) partitions deploy as
  separate runtime apps.

- Each custom partition requires its own vCore allocation in addition to the base services.

- Inbound AS2 and HTTP(S) receive endpoints always deploy as a dedicated Mule app for each endpoint
  and don’t support partitions.

Before you deploy, verify that your CloudHub organization has enough unallocated vCore capacity for
both the base settings and all planned custom partitions.

## See Also

[Deploying Partner Manager Runtime Apps](https://docs.mulesoft.com/partner-manager/latest/deploy-partner-manager)
