---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e6fb971779f2c8645acbc17f0729ac80e17e74f822cbcf046f399907125e2fc6
title: Get Process Status as XML
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/service_status_xml.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/service_status_xml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6670cab644bbb5bb4b35a2ec9e2bf1fe5d3bad984610ba4338501f5a1c6fae96
description: Get Tableau Server process status as machine-readable XML.
---
[Skip to main content](#main-content)

# Get Process Status as XML

To get a machine-readable version of the server process status, that is, a version of the status formatted in XML, use the following URL:

http://my\_tableau\_server/admin/systeminfo.xml

You must be signed in to Tableau Server to view the machine-readable process status, or have [enabled remote access](https://help.tableau.com/current/server-linux/en-gb/service_remote.htm).

The server returns a status report similar to the following:

<systeminfo xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <machines>
    <machine name="my\_tableau\_server">
    <repository worker="my\_tableau\_server:8060" status="Active" preferred="false"/>
    <dataengine worker="my\_tableau\_server:27042" status="Active"/>
    <applicationserver worker="my\_tableau\_server:8600" status="Active"/>
    <apiserver worker="my\_tableau\_server:8000" status="Active"/>
    <vizqlserver worker="my\_tableau\_server:9100" status="Active"/>
    <dataserver worker="my\_tableau\_server:9700" status="Active"/>
    <backgrounder worker="my\_tableau\_server:8250" status="Active"/>
    <gateway worker="my\_tableau\_server:80" status="Active"/>
    <searchandbrowse worker="my\_tableau\_server:11000" status="Active"/>
    <cacheserver worker="my\_tableau\_server:6379" status="Active"/>
    <filestore worker="my\_tableau\_server:9345" status="Active" pendingTransfers="0" failedTransfers="0" syncTimestamp="2015-02-27T20:30:48.564Z"/>
    <clustercontroller worker="my\_tableau\_server:12012" status="Active"/>
    <coordination worker="my\_tableau\_server:12000" status="Active"/>
    </machine>
  </machines>
  <service status="Active"/>
</systeminfo>

## Status values in the XML

- <process> worker – The name of the node running the process and the port the process is using.
- Status – The status of the process on the node. Possible values are: `Active`, `Passive`, `Unlicensed`, `Busy`, `Down`, `ReadOnly`, `ActiveSyncing`, `StatusNotAvailable`, `StatusNotAvailableSyncing`, `NotAvailable`, `DecommisionedReadOnly`, `DecomisioningReadOnly`, and `DecommissionFailedReadOnly`
- pendingTransfers – A count of the workbook or data source extracts the node needs to get to be fully synced. These represent items that were published to this file store node, and items that were published to other file store nodes and need to be copied to this node.
- failedTransfers – A count of the workbooks or data sources that did not transfer successfully to this file store node during the last automated job. The automated job normally runs about every 15 to 30 minutes, but may take longer when transferring a large number of extracts or large extracts.
    
    Failed transfers do not necessarily indicate a problem with Tableau Server. The recurring automated job will normally transfer files that failed during the previous sync. Reasons for failed file transfers are listed in the logs.
- syncTimestamp – The time in UTC of the last automated job that ran and synchronised files.