---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4caaab164da8b50f5f644a47efee4d7b195e214e88d5fc44bc2971de329ffc7d
title: Amazon EC2 Connector 3.1 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/amazon-ec2-connector/latest/amazon-ec2-connector-reference.md
canonical_url: https://docs.mulesoft.com/amazon-ec2-connector/latest/amazon-ec2-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 280a76aeabd98e49a89d4345c35afdb55f5a8ef666a20afd93b03f3007a05242
description: MuleSoft Documentation Site
products:
  - Amazon EC2 Connector
release: "3.1"
latest: true
---
---
product: Amazon EC2 Connector
version: 3.1
is-latest-version: true
---

# Amazon EC2 Connector 3.1 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## Configurations

---

### Configuration

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name for this configuration. Connectors reference the configuration with this name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><ul><li><p><a href="#config_basic">Basic</a></p></li><li><p><a href="#config_role">Role</a></p></li></ul></div></div></td><td><div><div><p>The connection types to provide to this configuration.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Expiration Policy</strong></p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><div><div><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before the runtime considers it eligible for expiration. This does not mean that the platform expires the instance at the exact moment that it becomes eligible. The runtime purges the instances when appropriate.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Connection Types

##### Basic

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Session Token</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The session token provided by Amazon STS.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The amount of time to wait (in milliseconds) when initially establishing a connection before the connector gives up and times out. A value of 0 means infinity and is not recommended.</p></div></div></td><td><div><div><p>50000</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Connections</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Sets the maximum number of allowed open HTTP connections.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The amount of time to wait (in milliseconds) for data to be transferred over an established, open connection before the connection times out. A value of 0 means infinity and is not recommended.</p></div></div></td><td><div><div><p>50000</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Socket Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Access Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The access key provided by Amazon.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Secret Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The secret key provided by Amazon.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Try Default AWSCredentials Provider Chain</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Set this field to true to obtain credentials from the AWS environment. See: <a href="https://docs.aws.amazon.com/sdk-for-java/latest/developer-guide/credentials.html">https://docs.aws.amazon.com/sdk-for-java/latest/developer-guide/credentials.html</a></p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Region Endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Set the topic region endpoint.</p></div></div></td><td><div><div><p>US_EAST_1</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Custom Service Endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Sets a custom service endpoint. Useful when a non-standard service endpoint is required, such as a VPC endpoint.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>TLS Configuration</strong></p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy host.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The optional proxy port.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy username.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy password.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Domain</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy domain.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Workstation</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy workstation.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

##### Role

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Role ARN</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Role ARN that uniquely identifies the role to assume to gain cross-account access.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>External ID</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A unique identifier that might be required when you assume a role in another account. If the administrator of the account to which the role belongs provides an external ID, then provide that value in this field.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Custom STS Endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Sets a custom STS endpoint. Useful when a non-standard service endpoint is required, such as a VPC endpoint.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Duration (in milliseconds) when initially establishing a connection before the connector gives up and times out. A value of 0 means infinity and is not recommended.</p></div></div></td><td><div><div><p>50000</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Connections</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Sets the maximum number of allowed open HTTP connections.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Duration (in milliseconds) to transfer data over an established, open connection before the connection times out. A value of 0 means infinity and is not recommended.</p></div></div></td><td><div><div><p>50000</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Socket Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Access Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Access key provided by Amazon.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Secret Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Secret key provided by Amazon.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Try Default AWSCredentials Provider Chain</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Set this field to true to obtain credentials from the AWS environment. See: <a href="https://docs.aws.amazon.com/sdk-for-java/latest/developer-guide/credentials.html">https://docs.aws.amazon.com/sdk-for-java/latest/developer-guide/credentials.html</a></p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Region Endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Set the topic region endpoint.</p></div></div></td><td><div><div><p>US_EAST_1</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Custom Service Endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Sets a custom service endpoint. Useful when a non-standard service endpoint is required, such as a VPC endpoint.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>TLS Configuration</strong></p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Optional proxy host.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Optional proxy port.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Optional proxy username.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Optional proxy password.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Domain</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Optional proxy domain.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Workstation</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Optional proxy workstation.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## Supported Operations

- [Allocate Address](#allocateAddress)

- [Assign IPv6 Addresses](#assignIpv6Addresses)

- [Assign Private IP Addresses](#assignPrivateIpAddresses)

- [Associate Address](#associateAddress)

- [Associate IAM Instance Profile](#associateIamInstanceProfile)

- [Attach Network Interface](#attachNetworkInterface)

- [Attach Volume](#attachVolume)

- [Authorize Security Group Egress](#authorizeSecurityGroupEgress)

- [Authorize Security Group Ingress](#authorizeSecurityGroupIngress)

- [Copy Snapshot](#copySnapshot)

- [Create Image](#createImage)

- [Create Key Pair](#createKeyPair)

- [Create Network Interface](#createNetworkInterface)

- [Create Security Group](#createSecurityGroup)

- [Create Snapshot](#createSnapshot)

- [Create Tags](#createTags)

- [Create Volume](#createVolume)

- [Delete Key Pair](#deleteKeyPair)

- [Delete Network Interface](#deleteNetworkInterface)

- [Delete Security Group](#deleteSecurityGroup)

- [Delete Snapshot](#deleteSnapshot)

- [Delete Tags](#deleteTags)

- [Delete Volume](#deleteVolume)

- [Deregister Image](#deregisterImage)

- [Describe Addresses](#describeAddresses)

- [Describe Availability Zones](#describeAvailabilityZones)

- [Describe IAM Instance Profile Associations](#describeIamInstanceProfileAssociations)

- [Describe Image Attribute](#describeImageAttribute)

- [Describe Images](#describeImages)

- [Describe Instance Attribute](#describeInstanceAttribute)

- [Describe Instance Status](#describeInstanceStatus)

- [Describe Instances](#describeInstances)

- [Describe Key Pairs](#describeKeyPairs)

- [Describe Moving Addresses](#describeMovingAddresses)

- [Describe Network Interface Attribute](#describeNetworkInterfaceAttribute)

- [Describe Network Interfaces](#describeNetworkInterfaces)

- [Describe Regions](#describeRegions)

- [Describe Security Group References](#describeSecurityGroupReferences)

- [Describe Security Groups](#describeSecurityGroups)

- [Describe Snapshot Attribute](#describeSnapshotAttribute)

- [Describe Snapshots](#describeSnapshots)

- [Describe Stale Security Groups](#describeStaleSecurityGroups)

- [Describe Tags](#describeTags)

- [Describe Volume Attribute](#describeVolumeAttribute)

- [Describe Volume Status](#describeVolumeStatus)

- [Describe Volumes](#describeVolumes)

- [Describe Volumes Modifications](#describeVolumesModifications)

- [Detach Network Interface](#detachNetworkInterface)

- [Detach Volume](#detachVolume)

- [Disassociate Address](#disassociateAddress)

- [Disassociate IAM Instance Profile](#disassociateIamInstanceProfile)

- [Enable Volume I/O](#enableVolumeIo)

- [Get Console Output](#getConsoleOutput)

- [Get Console Screenshot](#getConsoleScreenshot)

- [Get Password Data](#getPasswordData)

- [Import Key Pair](#importKeyPair)

- [Modify Image Attribute](#modifyImageAttribute)

- [Modify Instance Attribute](#modifyInstanceAttribute)

- [Modify Network Interface Attribute](#modifyNetworkInterfaceAttribute)

- [Modify Snapshot Attribute](#modifySnapshotAttribute)

- [Modify Volume](#modifyVolume)

- [Modify Volume Attribute](#modifyVolumeAttribute)

- [Monitor Instances](#monitorInstances)

- [Move Address To VPC](#moveAddressToVpc)

- [Reboot Instances](#rebootInstances)

- [Release Address](#releaseAddress)

- [Replace IAM Instance Profile Association](#replaceIamInstanceProfileAssociation)

- [Report Instance Status](#reportInstanceStatus)

- [Reset Image Attribute](#resetImageAttribute)

- [Reset Instance Attribute](#resetInstanceAttribute)

- [Reset Network Interface Attribute](#resetNetworkInterfaceAttribute)

- [Reset Snapshot Attribute](#resetSnapshotAttribute)

- [Restore Address To Classic](#restoreAddressToClassic)

- [Revoke Security Group Egress](#revokeSecurityGroupEgress)

- [Revoke Security Group Ingress](#revokeSecurityGroupIngress)

- [Run Instances](#runInstances)

- [Start Instances](#startInstances)

- [Stop Instances](#stopInstances)

- [Terminate Instances](#terminateInstances)

- [Unassign IPv6 Addresses](#unassignIpv6Addresses)

- [Unassign Private IP Addresses](#unassignPrivateIpAddresses)

- [Unmonitor Instances](#unmonitorInstances)

## Operations

### Allocate Address

`<ec2:allocate-address>`

Acquires an elastic IP address.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Domain</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Set to <code>vpc</code> to allocate the address for use with instances in a VPC. By default, if the Region supports EC2-Classic, this value is <code>standard</code>. Valid values are <code>standard</code> and <code>vpc</code>.</p></div></div></td><td><div><div><p><code>standard</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of a variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#AllocateAddressResult">Allocate Address Result</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Assign IPv6 Addresses

`<ec2:assign-ipv6-addresses>`

Assigns one or more IPv6 addresses to the specified network interface.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Network Interface Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ID of the network interface.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Ipv6 Address Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The number of IPv6 addresses to assign to the network interface. Amazon EC2 automatically selects the IPv6 addresses from the subnet range. You can’t use this option if specifying specific IPv6 addresses.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ipv6 Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more specific IPv6 addresses to be assigned to the network interface. You can’t use this option if you’re specifying a number of IPv6 addresses.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#AssignIpv6AddressesResult">Assign IPv6 Addresses Result</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Assign Private IP Addresses

`<ec2:assign-private-ip-addresses>`

Assigns one or more secondary private IP addresses to the specified network interface.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Network Interface Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ID of the network interface.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Allow Reassignment</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Indicates whether to allow an IP address that is already assigned to another network interface or instance to be reassigned to the specified network interface.</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Private Ip Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more IP addresses to be assigned as a secondary private IP address to the network interface. You can’t specify this parameter when also specifying a number of secondary IP addresses.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Secondary Private Ip Address Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The number of secondary IP addresses to assign to the network interface. You can’t specify this parameter when also specifying private IP addresses.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Associate Address

`<ec2:associate-address>`

Associates an Elastic IP address with an instance or a network interface. Associating an Elastic IP
address with an interface in a different network border group is not allowed.

> [!NOTE] This operation is idempotent. If you perform the operation more than once, an error is not
> returned, and each time the Elastic IP address is remapped to the same instance, you might be
> charged.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Allocation Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>EC2-VPC - The allocation ID. This is required for EC2-VPC.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Allow Reassociation</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>EC2-VPC - For a VPC in an EC2-Classic account, specify <code>true</code> to allow an Elastic IP address that is already associated with an instance or network interface to be reassociated with the specified instance or network interface. Otherwise, the operation fails.</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ID of the instance.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Network Interface Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>EC2-VPC - ID of the network interface.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Private Ip Address</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>EC2-VPC - Primary or secondary private IP address to associate with the Elastic IP address.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Public Ip</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Elastic IP address. This is required for EC2-Classic.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Associate IAM Instance Profile

`<ec2:associate-iam-instance-profile>`

Associates an IAM instance profile with a running or stopped instance. Associating more than one IAM
instance profile with an instance is not allowed.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the instance.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Profile Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the IAM instance profile.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#IamInstanceProfileAssociation">IAM Instance Profile Association</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Attach Network Interface

`<ec2:attach-network-interface>`

Attaches a network interface to an instance.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Device Index</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Index of the device for the network interface attachment.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the instance.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Network Interface Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the network interface.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Attach Volume

`<ec2:attach-volume>`

Attaches an EBS volume to a running or stopped instance and exposes it to the instance with the
specified device name. Encrypted EBS volumes can be attached only to instances that support Amazon
EBS encryption.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Volume Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ID of the EBS volume.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ID of the instance.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Device</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The device name to expose to the instance (for example, /dev/sdh or xvdh).</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#VolumeAttachment">Volume Attachment</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Authorize Security Group Egress

`<ec2:authorize-security-group-egress>`

(EC2-VPC only) Adds one or more egress rules to a security group to use with a VPC.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Group Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ID of the security group.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Cidr Ip</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The CIDR IPv4 address range.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ip Protocol</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The IP protocol name or number.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>From Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The start of port range for the TCP and UDP protocols, or an ICMP type number.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>To Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The end of port range for the TCP and UDP protocols, or an ICMP type number.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ip Permissions</strong></p></td><td><div><div><p>Array of <a href="#IpPermission">IP Permission</a></p></div></div></td><td><div><div><p>Sets of IP permissions.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Source Security Group Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a destination security group.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Source Security Group Owner Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The AWS account number for a destination security group.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Authorize Security Group Ingress

`<ec2:authorize-security-group-ingress>`

Adds one or more ingress rules to a security group.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Group Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID or name of the security group. For security groups in a non-default VPC, you must specify the group ID (rather than the Group Name).</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Group Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the name of the security group for EC2-Classic and default VPC.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Cidr Ip</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>IPv4 address range in CIDR format.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ip Protocol</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>IP protocol name (<code>tcp</code>, <code>udp</code>, <code>icmp</code>) or number. For <code>icmpv6</code>, specify a set of IP permissions.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>From Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Start of port range for the TCP and UDP protocols, or an ICMP/ICMPv6 type number.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>To Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>End of port range for the TCP and UDP protocols, or an ICMP/ICMPv6 code number.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ip Permissions</strong></p></td><td><div><div><p>Array of <a href="#IpPermission">IP Permission</a></p></div></div></td><td><div><div><p>A set of IP permissions.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Source Security Group Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>EC2-Classic, default VPC - The name of the source security group.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Source Security Group Owner Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>In EC2-Classic, the AWS account number for the source security group, if the source security group is in a different account. You can’t specify this parameter in combination with the CIDR IP address range, IP protocol, Start and End of port range parameters.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Copy Snapshot

`<ec2:copy-snapshot>`

Copies a point-in-time snapshot of an EBS volume and stores it in Amazon S3. You can copy the
snapshot within the same region, or from one region to another. You can use the snapshot to create
EBS volumes or Amazon Machine Images (AMIs).

Copies of encrypted EBS snapshots remain encrypted and copies of unencrypted snapshots remain
unencrypted. To encrypt unencrypted snapshots, specify the `Encrypted` parameter during the copy
snapshot operation. Encrypted snapshot copies use the default AWS Key Management Service (AWS KMS)
customer key (CMK). You can use the `KmsKeyId` parameter to specify a non-default CMK. To copy an
encrypted snapshot that is shared from another account, you must have permissions for the CMK that
is used to encrypt the snapshot.

Snapshots that are created by the `copySnapshot` action have a random volume ID that must not be
used for any other purpose.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Source Snapshot Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the EBS snapshot to copy.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Source Region</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>APNORTHEAST1</p></li><li><p>APNORTHEAST2</p></li><li><p>APSOUTH1</p></li><li><p>APSOUTHEAST1</p></li><li><p>APSOUTHEAST2</p></li><li><p>CACENTRAL1</p></li><li><p>EUCENTRAL1</p></li><li><p>EUWEST1</p></li><li><p>EUWEST2</p></li><li><p>SAEAST1</p></li><li><p>USEAST1</p></li><li><p>USEAST2</p></li><li><p>USWEST1</p></li><li><p>USWEST2</p></li></ul></div></div></td><td><div><div><p>ID of the region that contains the snapshot to copy.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Description</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Description for the EBS snapshot.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Destination Region</strong></p></td><td><div><div><p>String. Enumeration, one of:</p></div><div><ul><li><p>APNORTHEAST1</p></li><li><p>APNORTHEAST2</p></li><li><p>APSOUTH1</p></li><li><p>APSOUTHEAST1</p></li><li><p>APSOUTHEAST2</p></li><li><p>CACENTRAL1</p></li><li><p>EUCENTRAL1</p></li><li><p>EUWEST1</p></li><li><p>EUWEST2</p></li><li><p>SAEAST1</p></li><li><p>USEAST1</p></li><li><p>USEAST2</p></li><li><p>USWEST1</p></li><li><p>USWEST2</p></li></ul></div></div></td><td><div><div><p>Destination region to use in the <code>PresignedUrl</code> parameter of a copy snapshot operation. The snapshot is copied to the regional endpoint to which you send the HTTP request.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Presigned Url</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The pre-signed URL that facilitates copying an encrypted snapshot.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Encrypted</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether the destination snapshot should be encrypted.</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Kms Key Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Full ARN of the AWS Key Management Service (AWS KMS) CMK to use when creating the snapshot copy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Create Image

`<ec2:create-image>`

Creates an Amazon EBS-backed AMI from a running or stopped instance.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Instance information.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>I Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Instance name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Create Key Pair

`<ec2:create-key-pair>`

Creates a new 2048-bit RSA key pair with the specified name. The public key is stored by Amazon EC2
and the private key is returned to you. The private key is returned as an unencrypted PEM-encoded
PKCS#8 private key. If a key with the specified name already exists, Amazon EC2 returns an error.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Key Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Unique name for the key pair.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#KeyPair">Key Pair</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Create Network Interface

`<ec2:create-network-interface>`

Creates a network interface in the specified subnet.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Subnet Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ID of the subnet to associate with the network interface.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Description</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A description for the network interface.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Groups</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>The IDs of one or more security groups.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ipv6 Address Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The number of IPv6 addresses to assign to a network interface. Amazon EC2 automatically selects the IPv6 addresses from the subnet range.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ipv6 Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more specific IPv6 addresses from the IPv6 CIDR block range of your subnet. You can’t use this option if you’re specifying a number of IPv6 addresses.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Private Ip Address</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The primary private IPv4 address of the network interface.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Private Ip Addresses</strong></p></td><td><div><div><p>Array of <a href="#PrivateIpAddressSpecification">Private IP Address Specification</a></p></div></div></td><td><div><div><p>One or more private IPv4 addresses.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Secondary Private Ip Address Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The number of secondary private IPv4 addresses to assign to a network interface.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#NetworkInterface">Network Interface</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Create Security Group

`<ec2:create-security-group>`

Creates a security group.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Vpc Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the VPC.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Group Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the security group.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Description</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Description for the security group.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Create Snapshot

`<ec2:create-snapshot>`

Creates a snapshot of an EBS volume and stores it in Amazon S3. You can use snapshots for backups,
to make copies of EBS volumes, and to save data before shutting down an instance. When a snapshot is
created, any AWS Marketplace product codes that are associated with the source volume are propagated
to the snapshot.

You can take a snapshot of an attached volume that is in use, but snapshots capture only the data
that is written to your EBS volume at the time the snapshot command is issued. Data that is cached
by any apps or the operating system is excluded.

Your snapshot should be complete if you can pause file systems on the volume long enough to take the
snapshot.

If you can’t pause all file writes to the volume, to ensure a consistent and complete snapshot, do
the following:

1.  Unmount the volume from within the instance.

2.  Issue the snapshot command.

3.  Remount the volume.  
    You can remount and use your volume while the snapshot status is pending.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Volume Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the EBS volume.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Description</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Description for the snapshot.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#Snapshot">Snapshot</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Create Tags

`<ec2:create-tags>`

Adds or overwrites one or more tags for the specified Amazon EC2 resources. Each resource can have a
maximum of 50 tags. Each tag consists of a key and optional value. Tag keys must be unique per
resource.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Resources</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>List of IDs of one or more resources to tag. For example, <code>ami-1a2b3c4d</code>.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Tags</strong></p></td><td><div><div><p>Array of <a href="#Tag">Tag</a></p></div></div></td><td><div><div><p>List of one or more tags. The value parameter is required, but if you don’t want the tag to have a value, specify the parameter with no value, and Mule sets the value to an empty string.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Create Volume

`<ec2:create-volume>`

Creates an EBS volume to attach to an instance that is in the same Availability Zone. The volume is
created in the regional endpoint to which you send the HTTP request. You can create a new empty
volume or restore a volume from an EBS snapshot. Any AWS Marketplace product codes from the snapshot
are propagated to the volume.

To create encrypted volumes, use the `Encrypted` parameter. Encrypted volumes can be attached only
to instances that support Amazon EBS encryption. Volumes that are created from encrypted snapshots
are automatically encrypted.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Availability Zone</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The Amazon availability zone in which to create the volume.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Encrypted</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to encrypt the volume.</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Iops</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Only valid for provisioned IOPS SSD volumes. The number of I/O operations per second (IOPS) to provision for the volume, with a maximum ratio of 50 IOPS/GiB.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Kms Key Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Full ARN of the AWS Key Management Service (AWS KMS) customer key (CMK) to use when creating the encrypted volume.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The size of the volume, in GiBs.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Snapshot Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The snapshot from which to create the volume.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Volume Type</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>Standard</p></li><li><p>Io1</p></li><li><p>Gp2</p></li><li><p>Sc1</p></li><li><p>St1</p></li></ul></div></div></td><td><div><div><p>The volume type.</p></div></div></td><td><div><div><p>Standard</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#Volume">Volume</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Delete Key Pair

`<ec2:delete-key-pair>`

Removes the public key from Amazon EC2 and deletes the specified key pair.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Key Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the key pair to delete.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Delete Network Interface

`<ec2:delete-network-interface>`

Deletes the specified network interface. You must detach the network interface before you can delete
it.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Network Interface Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the network interface.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Delete Security Group

`<ec2:delete-security-group>`

Deletes a security group.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Group Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The security group ID is required for nondefault VPC.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Group Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>For EC2-Classic and default VPC, name of the security group.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Delete Snapshot

`<ec2:delete-snapshot>`

Deletes the specified snapshot. When you make periodic snapshots of a volume, the snapshots are
incremental, which means that only the blocks that changes on the device since your last snapshot
are saved in the new snapshot. When you delete a snapshot, only the data that is not needed for any
other snapshot is removed. This ensures that, no matter which prior snapshots were deleted, all
active snapshots have access to all the information needed to restore the volume.

You cannot delete a snapshot of the root device of an EBS volume used by a registered AMI. You must
de-register the AMI before you can delete the snapshot.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Snapshot Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the EBS snapshot.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Delete Tags

`<ec2:delete-tags>`

Deletes the specified set of tags from the specified set of resources. This call is designed to
follow a `DescribeTags` call so you can first determine what tags a resource has. You can then call
`DeleteTags` with the resource ID and the specific tags you want to delete.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Resources</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>List of resource IDs, for example: <code>ami-1a2b3c4d</code>. You can specify more than one resource ID.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Tags</strong></p></td><td><div><div><p>Array of <a href="#Tag">Tag</a></p></div></div></td><td><div><div><p>List of one or more tags to delete. If you omit the value parameter, Mule deletes the tag regardless of its value. If you specify this parameter with an empty string as the value, Mule deletes the key only if its value is an empty string.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Delete Volume

`<ec2:delete-volume>`

Deletes the specified EBS volume. The volume must be in the available state (not attached to an
instance). The volume might remain in the deleting state for several minutes.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Volume Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the volume.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Deregister Image

`<ec2:deregister-image>`

Deregisters the specified AMI. Once deregistered, the AMI cannot be used to launch new instances.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Image Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>AMI ID to deregister.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Describe Addresses

`<ec2:describe-addresses>`

Describes one or more of your Elastic IP addresses.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Allocation Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>For EC2-VPC, one or more allocation IDs.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Filters</strong></p></td><td><div><div><p>Array of <a href="#Filter">Filter</a></p></div></div></td><td><div><div><p>One or more filters. Filter names and values are case-sensitive.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Public Ips</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>For EC2-Classic, one or more Elastic IP addresses.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#Address">Address</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Describe Availability Zones

`<ec2:describe-availability-zones>`

Describes one or more of the Availability Zones that are currently available to the account. The
results include only the zones for the region you’re currently using.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Zone Names</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>The names of one or more Availability Zones.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Filters</strong></p></td><td><div><div><p>Array of <a href="#Filter">Filter</a></p></div></div></td><td><div><div><p>One or more filters.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#AvailabilityZone">Availability Zone</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Describe IAM Instance Profile Associations

`<ec2:describe-iam-instance-profile-associations>`

Describes your IAM instance profile associations.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Association Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more IAM instance profile associations.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Filters</strong></p></td><td><div><div><p>Array of <a href="#Filter">Filter</a></p></div></div></td><td><div><div><p>One or more filters.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#IamInstanceProfileAssociation">IAM Instance Profile Association</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Describe Image Attribute

`<ec2:describe-image-attribute>`

Describes attributes of an AMI. You can specify only one attribute at a time.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Image Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the AMI.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attribute</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The attribute to reset (currently you can reset only the launch permission attribute).</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#ImageAttribute">Image Attribute</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Describe Images

`<ec2:describe-images>`

Describes the images in AWS (AMIs, AKIs, and ARIs). Images available to you include public images,
private images that you own, and private images owned by other AWS accounts for which you have
explicit launch permissions.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#Image">Image</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Describe Instance Attribute

`<ec2:describe-instance-attribute>`

Describes the specified attribute of the specified instance. You can specify only one attribute at a
time. Valid attribute values are:

- `blockDeviceMapping`

- `disableApiTermination`

- `ebsOptimized`, `groupSet`

- `instanceInitiatedShutdownBehavior`

- `instanceType`

- `kernel`

- `productCodes`

- `ramdisk`

- `rootDeviceName`

- `sourceDestCheck`

- `sriovNetSupport`

- `userData`

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attribute</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Instance attribute.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the instance.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#InstanceAttribute">Instance Attribute</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Describe Instance Status

`<ec2:describe-instance-status>`

Describes the status of one or more instances. By default, only running instances are described,
unless otherwise specified.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Instance Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more instance IDs.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Filters</strong></p></td><td><div><div><p>Array of <a href="#Filter">Filter</a></p></div></div></td><td><div><div><p>One or more filters.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#InstanceStatus">Instance Status</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Describe Instances

`<ec2:describe-instances>`

Describes one or more of your instances. If you specify one or more instance IDs, Amazon EC2 returns
information for those instances. If you don’t specify instance IDs or filters, Amazon EC2 returns
information for all instances, which can have a performance impact. If you specify an invalid
instance ID, an error is returned.

If you specify an instance that you don’t own, that instance is not included in the returned
results.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Instance Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more instance IDs.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Filters</strong></p></td><td><div><div><p>Array of <a href="#Filter">Filter</a></p></div></div></td><td><div><div><p>One or more filters.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#Reservation">Reservation</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Describe Key Pairs

`<ec2:describe-key-pairs>`

Describes one or more of your key pairs.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Key Names</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more key pair names for which the describeKeyPairs service needs to return information. When the list is null or empty, it returns all the available key pairs' information.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Filters</strong></p></td><td><div><div><p>Array of <a href="#Filter">Filter</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#KeyPairInfo">Key Pair Info</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Describe Moving Addresses

`<ec2:describe-moving-addresses>`

Describes the Elastic IP addresses to move to the EC2-VPC platform, or to restore to the EC2-Classic
platform. This request does not return information about any other Elastic IP addresses in your
account.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Filters</strong></p></td><td><div><div><p>Array of <a href="#Filter">Filter</a></p></div></div></td><td><div><div><p>One or more filters.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Public Ips</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more Elastic IP addresses.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-iterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#repeatable-file-store-iterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><div><div><p>Configure how Mule processes streams with streaming strategies. Repeatable streams are the default behavior.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Message of <a href="#MovingAddressStatus">Move Address Status</a> payload and <a href="#RequestIDAttribute">Request ID Attribute</a> attributes</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 2](#exceptionthrows2)

### Describe Network Interface Attribute

`<ec2:describe-network-interface-attribute>`

Describes a network interface attribute. You can specify only one attribute at a time.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attribute</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The attribute of the network interface. This parameter is required.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Network Interface Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ID of the network interface.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#DescribeNetworkInterfaceAttributeResult">Describe Network Interface Attribute Result</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Describe Network Interfaces

`<ec2:describe-network-interfaces>`

Describes one or more of your network interfaces.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Filters</strong></p></td><td><div><div><p>Array of <a href="#Filter">Filter</a></p></div></div></td><td><div><div><p>One or more filters.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Network Interface Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more network interface IDs.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#NetworkInterface">Network Interface</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Describe Regions

`<ec2:describe-regions>`

Describes one or more regions that are currently available to you.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Region Names</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>The names of one or more regions.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Filters</strong></p></td><td><div><div><p>Array of <a href="#Filter">Filter</a></p></div></div></td><td><div><div><p>One or more filters.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#Region">Region</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Describe Security Group References

`<ec2:describe-security-group-references>`

(EC2-VPC only) Describes the VPCs on the other side of a VPC peering connection that are referencing
the security groups you’ve specified in this request.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Group Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more security group IDs in your account.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#SecurityGroupReference">Security Group Reference</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Describe Security Groups

`<ec2:describe-security-groups>`

Describes one or more of your security groups.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Group Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more security group IDs.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Group Names</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>(EC2-Classic and default VPC only) One or more security group names.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Filters</strong></p></td><td><div><div><p>Array of <a href="#Filter">Filter</a></p></div></div></td><td><div><div><p>One or more filters.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#SecurityGroup">Security Group</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Describe Snapshot Attribute

`<ec2:describe-snapshot-attribute>`

Describes the specified attribute of the specified snapshot. You can specify only one attribute at a
time.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Snapshot Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the EBS snapshot.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attribute</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ProductCodes</p></li><li><p>CreateVolumePermission</p></li></ul></div></div></td><td><div><div><p>The snapshot attribute to view.</p></div></div></td><td><div><div><p>CreateVolumePermission</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#DescribeSnapshotAttributeResult">Describe Snapshot Attribute Result</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Describe Snapshots

`<ec2:describe-snapshots>`

Describes one or more of the EBS snapshots available to you. Available snapshots include:

- Public snapshots available for any AWS account to launch

- Private snapshots that you own

- Private snapshots owned by another AWS account but for which you have explicit create volume
  permissions

The list of snapshots returned can be modified by specifying snapshot IDs, snapshot owners, or AWS
accounts with create volume permissions. If no options are specified, Amazon EC2 returns all
snapshots for which you have create volume permissions.

If you specify:

- One or more snapshot IDs, only snapshots that have the specified IDs are returned.

- An invalid snapshot ID, an error is returned.

- A snapshot ID for which you do not have access, it is not included in the returned results.

- One or more snapshot owners using the OwnerIds option, only snapshots from the specified owners
  and for which you have access are returned.  
  The results can include the AWS account IDs of the specified owners: `amazon` for snapshots owned
  by Amazon, or `self` for snapshots that you own.

- A list of restorable users, only snapshots with create snapshot permissions for those users are
  returned.

You can specify AWS account IDs (if you own the snapshots): `self` for snapshots you own or to which
you have explicit permissions, or `all` for public snapshots.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Snapshot Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more snapshot IDs.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Owner Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Returns the snapshots owned by the specified owner.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Restorable By User Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more AWS accounts IDs that can create volumes from the snapshot.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Filters</strong></p></td><td><div><div><p>Array of <a href="#Filter">Filter</a></p></div></div></td><td><div><div><p>One or more filters.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-iterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#repeatable-file-store-iterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><div><div><p>Configure how Mule processes streams with streaming strategies. Repeatable streams are the default behavior.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Message of <a href="#Snapshot">Snapshot</a> payload and <a href="#RequestIDAttribute">Request ID Attribute</a> attributes</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 2](#exceptionthrows2)

### Describe Stale Security Groups

`<ec2:describe-stale-security-groups>`

(EC2-VPC only) Describes the stale security group rules for security groups in a specified VPC.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Vpc Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ID of the VPC.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-iterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#repeatable-file-store-iterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><div><div><p>Configure how Mule processes streams with streaming strategies. Repeatable streams are the default behavior.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Message of <a href="#StaleSecurityGroup">Stale Security Group</a> payload and <a href="#RequestIDAttribute">Request ID Attribute</a> attributes</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 2](#exceptionthrows2)

### Describe Tags

`<ec2:describe-tags>`

Describes one or more of the tags for your EC2 resources.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Filters</strong></p></td><td><div><div><p>Array of <a href="#Filter">Filter</a></p></div></div></td><td><div><div><p>One or more filters</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#TagDescription">Tag Description</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Describe Volume Attribute

`<ec2:describe-volume-attribute>`

Describes the specified attribute of the specified volume. You can specify only one attribute at a
time.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Volume Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ID of the volume.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attribute Name</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AutoEnableIO</p></li><li><p>ProductCodes</p></li></ul></div></div></td><td><div><div><p>The attribute of the volume.</p></div></div></td><td><div><div><p>AutoEnableIO</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#DescribeVolumeAttributeResult">Describe Volume Attribute Result</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Describe Volume Status

`<ec2:describe-volume-status>`

Describes the status of the specified volumes and provides the result of the checks performed on
your volumes to determine events that can impair the performance of your volumes.

If an issue occurs on the volume’s underlying host, volume performance can be affected. If the
volume’s underlying host experiences a power outage or system issue, after the system is restored,
data inconsistencies on the volume are possible. Volume events notify you if this occurs. Volume
actions notify you if any action must be taken in response to the event.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Volume Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more volume IDs.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Filters</strong></p></td><td><div><div><p>Array of <a href="#Filter">Filter</a></p></div></div></td><td><div><div><p>One or more filters.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-iterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#repeatable-file-store-iterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><div><div><p>Configure how Mule processes streams with streaming strategies. Repeatable streams are the default behavior.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Message of <a href="#VolumeStatusItem">Volume Status Item</a> payload and <a href="#RequestIDAttribute">Request ID Attribute</a> attributes</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 2](#exceptionthrows2)

### Describe Volumes

`<ec2:describe-volumes>`

Describes the specified EBS volumes. If you are describing a long list of volumes, you can paginate
the output to make the list more manageable. The `MaxResults` parameter sets the maximum number of
results returned in a single page. If the list of results exceeds your `MaxResults` value, then that
number of results is returned along with a `NextToken` value that can be passed to a subsequent
`DescribeVolumes` request to retrieve the remaining results.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Volume Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more volume IDs.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Filters</strong></p></td><td><div><div><p>Array of <a href="#Filter">Filter</a></p></div></div></td><td><div><div><p>One or more filters.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-iterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#repeatable-file-store-iterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><div><div><p>Configure how Mule processes streams with streaming strategies. Repeatable streams are the default behavior.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Message of <a href="#Volume">Volume</a> payload and <a href="#RequestIDAttribute">Request ID Attribute</a> attributes</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 2](#exceptionthrows2)

### Describe Volumes Modifications

`<ec2:describe-volumes-modifications>`

Reports the current modification status of EBS volumes. Current-generation EBS volumes support
modification of attributes including type, size, and (for io1 volumes) IOPS provisioning while
either attached to or detached from an instance. Following an action from the API or the console to
modify a volume, the status of the modification can be modifying, optimizing, completed, or failed.
If a volume has never been modified, then certain elements of the returned VolumeModification
objects are null.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Volume Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more volume IDs for which in-progress modifications will be described.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Filters</strong></p></td><td><div><div><p>Array of <a href="#Filter">Filter</a></p></div></div></td><td><div><div><p>One or more filters.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-iterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#repeatable-file-store-iterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><div><div><p>Configure how Mule processes streams with streaming strategies. Repeatable streams are the default behavior.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Message of <a href="#VolumeModification">Volume Modification</a> payload and <a href="#RequestIDAttribute">Request ID Attribute</a> attributes</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 2](#exceptionthrows2)

### Detach Network Interface

`<ec2:detach-network-interface>`

Detaches a network interface from an instance.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attachment Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ID of the network interface.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Force</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to force a detachment.</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Detach Volume

`<ec2:detach-volume>`

Detaches an EBS volume from an instance. You must unmount any file systems on the device within your
operating system before detaching the volume. Failure to do so can result in the volume becoming
stuck in the busy state while detaching. If this happens, detachment can be delayed indefinitely
until you unmount the volume, force detachment, reboot the instance, or all three.

If an EBS volume is the root device of an instance, it can’t be detached while the instance is
running. To detach the root volume, stop the instance first. When a volume with an AWS Marketplace
product code is detached from an instance, the product code is no longer associated with the
instance.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Volume Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ID of the volume.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Device</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The device name.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Force</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Forces detachment if the previous detachment attempt did not occur cleanly (for example, logging into an instance, unmounting the volume, and detaching normally).</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ID of the instance.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#VolumeAttachment">Volume Attachment</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Disassociate Address

`<ec2:disassociate-address>`

Disassociates an Elastic IP address from the instance or network interface it’s associated with.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Association Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Association ID. Required for EC2-VPC.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Public Ip</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>EC2-Classic Elastic IP address. Required for EC2-Classic.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Disassociate IAM Instance Profile

`<ec2:disassociate-iam-instance-profile>`

Disassociates an IAM instance profile from a running or stopped instance. Use
DescribeIamInstanceProfileAssociations to get the association ID.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Association Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ID of the IAM instance profile association.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#IamInstanceProfileAssociation">IAM Instance Profile Association</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Enable Volume I/O

`<ec2:enable-volume-io>`

Enables input and output operations for a volume that had I/O operations disabled because the data
on the volume was potentially inconsistent.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Volume Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the volume.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Get Console Output

`<ec2:get-console-output>`

Retrieves console output for the specified instance.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ID of the instance.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#GetConsoleOutputResult">Get Console Output Result</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Get Console Screenshot

`<ec2:get-console-screenshot>`

Retrieve a JPG-format screenshot of a running instance to help with troubleshooting. The returned
content is Base64-encoded.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the instance.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#GetConsoleScreenshotResult">Get Console Screenshot Result</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Get Password Data

`<ec2:get-password-data>`

Retrieves the encrypted administrator password for an instance running Windows.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ID of the Windows instance.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#GetPasswordDataResult">Get Password Data Result</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1).

### Import Key Pair

`<ec2:import-key-pair>` Imports the public key from an RSA key pair that you created with a
third-party tool. Compare this with CreateKeyPair, in which AWS creates the key pair and gives the
keys to you (AWS keeps a copy of the public key). With ImportKeyPair, you create the key pair and
give AWS just the public key. The private key is never transferred between you and AWS.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Key Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A unique name for the key pair.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Public Key Material</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The public key which must be base64-encoded.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#ImportKeyPairResult">Import Key Pair Result</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Modify Image Attribute

`<ec2:modify-image-attribute>`

Modifies the specified attribute of the specified AMI. You can specify only one attribute at a time.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Image Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the AMI.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Description</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Description of the AMI.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Attribute</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the attribute to modify.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Operation Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Type of operation.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Launch Permissions</strong></p></td><td><div><div><p>Array of <a href="#LaunchPermission">Launch Permission</a></p></div></div></td><td><div><div><p>Launch permissions for the AMI.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Product Codes</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>The DevPay product codes. After you add a product code to an AMI, it can’t be removed.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Value of the attribute to modify.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Modify Instance Attribute

`<ec2:modify-instance-attribute>`

Modifies the specified attribute of the specified instance. You can specify only one attribute at a
time. To modify some attributes, the instance must be stopped.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the instance.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attribute</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the attribute.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>New value for the attribute.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Modify Network Interface Attribute

`<ec2:modify-network-interface-attribute>`

Modifies the specified network interface attribute. You can specify only one attribute at a time. Be
careful while using this operation.

- To modify only the **Description** attribute, pass only the description along with **Network
  Interface Id**.

- To modify **Attachment Id**, only send **Attachment Id** and **Delete On Termination** set to
  `false`.

- To modify **Groups**, send `groupSet` along with **Network Interface Id**.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Network Interface Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the network interface.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attachment Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the network interface attachment.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Description</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Description for the network interface.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Groups</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Changes the security groups for the network interface. The new set of groups you specify replaces the current set. You must specify at least one group, even if it’s just the default security group in the VPC. You must specify the ID of the security group, not the name.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Delete On Termination</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Indicates whether the network interface is deleted when the instance is terminated.</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Source Dest Check</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Indicates whether source or destination checking is enabled. A value of <code>true</code> means checking is enabled, and <code>false</code> means checking is disabled. This value must be <code>false</code> for a NAT instance to perform NAT.</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Modify Snapshot Attribute

`<ec2:modify-snapshot-attribute>`

Adds or removes permission settings for the specified snapshot. You can add or remove specified AWS
account IDs from a snapshot’s list of create volume permissions, but you cannot do both in a single
API call. If you need to both add and remove account IDs for a snapshot, you must use multiple API
calls.

You can’t make encrypted snapshots and snapshots with AWS Marketplace product codes public.
Snapshots encrypted with your default CMK cannot be shared with other accounts.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Snapshot Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the snapshot.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attribute</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ProductCodes</p></li><li><p>CreateVolumePermission</p></li></ul></div></div></td><td><div><div><p>The snapshot attribute to modify.</p></div></div></td><td><div><div><p>CreateVolumePermission</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Operation Type</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>Add</p></li><li><p>Remove</p></li></ul></div></div></td><td><div><div><p>Type of operation to perform to the attribute.</p></div></div></td><td><div><div><p>Add</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Group Names</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Group to modify for the snapshot.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>User Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Account ID to modify for the snapshot.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Modify Volume

`<ec2:modify-volume>`

You can modify several parameters of an existing EBS volume, including volume size, volume type, and
IOPS capacity. If your EBS volume is attached to a current-generation EC2 instance type, it might be
possible to apply these changes without stopping the instance or detaching the volume from it. When
you complete a resize operation on your volume, you need to extend the volume’s file-system size to
take advantage of the new storage capacity.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Volume Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the volume to modify.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Iops</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Target IOPS rate of the volume to modify.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Target size in GiB of the volume to modify.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Volume Type</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>Standard</p></li><li><p>Io1</p></li><li><p>Gp2</p></li><li><p>Sc1</p></li><li><p>St1</p></li></ul></div></div></td><td><div><div><p>Target EBS volume type of the volume to be modified</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#VolumeModification">Volume Modification</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Modify Volume Attribute

`<ec2:modify-volume-attribute>`

Modifies a volume attribute. By default, all I/O operations for the volume are suspended when the
data on the volume is determined to be potentially inconsistent. This behavior prevents undetectable
latent data corruption. The I/O access to the volume can be resumed by first enabling I/O access and
then checking the data consistency on your volume.

You can change the default behavior to resume I/O operations. It is best to change the default
behavior only for boot volumes or for volumes that are stateless or disposable.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Volume Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the volume.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Auto Enable IO</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Indicates whether the volume should be auto-enabled for I/O operations.</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Monitor Instances

`<ec2:monitor-instances>`

Enables detailed monitoring for a running instance. Otherwise, basic monitoring is enabled.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Instance Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more instance IDs.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#InstanceMonitoring">Instance Monitoring</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Move Address To VPC

`<ec2:move-address-to-vpc>`

Moves an Elastic IP address from the EC2-Classic platform to the EC2-VPC platform. The Elastic IP
address must be allocated to your account for more than 24 hours, and it must not be associated with
an instance.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Public Ip</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The Elastic IP address.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#MoveAddressToVpcResult">Move Address To VPC Result</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Reboot Instances

`<ec2:reboot-instances>`

Requests a reboot of one or more instances. This operation is asynchronous, meaning that it only
queues a request to reboot the specified instances. The operation succeeds if the instances are
valid and belong to you. Requests to reboot terminated instances are ignored. If an instance does
not cleanly shut down within four minutes, Amazon EC2 performs a hard reboot.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Instance Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more instance IDs.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Release Address

`<ec2:release-address>`

Releases the specified Elastic IP address. After an Elastic IP address is released, it is sent to
the IP address pool and might be unavailable to you.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Allocation Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Required allocation ID for EC2-VPC.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Public Ip</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Required Elastic IP address for EC2-Classic.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Replace IAM Instance Profile Association

`<ec2:replace-iam-instance-profile-association>`

Replaces an IAM instance profile for the specified running instance. You can use this action to
change the IAM instance profile that’s associated with an instance without having to disassociate
the existing IAM instance profile first.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Association Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the existing IAM instance profile association</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Profile Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the instance profile to replace.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#IamInstanceProfileAssociation">IAM Instance Profile Association</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Report Instance Status

`<ec2:report-instance-status>`

Submits feedback about the status of an instance. The instance must be in the running state.

If your experience with the instance differs from the instance status returned by
`DescribeInstanceStatus`, use `ReportInstanceStatus` to report your experience with the instance.
Amazon EC2 collects this information to improve the accuracy of status checks. Use of this action
does not change the value returned by DescribeInstanceStatus.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Instance Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more instance IDs.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reason Codes</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more reason codes that describes the health state of your instance.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Status</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The status of all instances listed.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Description</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Descriptive text about the health state of your instance.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Reset Image Attribute

`<ec2:reset-image-attribute>`

Resets an attribute of an AMI to its default value.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Image Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the AMI.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attribute</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Attribute to reset. Currently, you can only reset the launch permission attribute).</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Reset Instance Attribute

`<ec2:reset-instance-attribute>`

Resets an attribute of an instance to its default value. To reset the kernel or RAM disk, the
instance must be in a stopped state. To reset the `sourceDestCheck`, the instance can be either
running or stopped. The `sourceDestCheck` attribute controls whether source or destination checking
is enabled. The default value is `true`, which means checking is enabled. This value must be `false`
for a NAT instance to perform NAT.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the instance.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attribute</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Attribute to reset. You can reset only the following attributes:</p></div><div><ul><li><p><code>kernel</code></p></li><li><p><code>ramdisk</code></p></li><li><p><code>sourceDestCheck</code></p></li></ul></div><div><p>To change an instance attribute, use <code>ModifyInstanceAttribute</code>.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Reset Network Interface Attribute

`<ec2:reset-network-interface-attribute>`

Resets a network interface attribute. You can specify only one attribute at a time.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Network Interface Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the network interface.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Source Dest Check</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Source or destination checking attribute. Resets the value to <code>true</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Reset Snapshot Attribute

`<ec2:reset-snapshot-attribute>`

Resets permission settings for the specified snapshot.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Snapshot Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the snapshot.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attribute</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ProductCodes</p></li><li><p>CreateVolumePermission</p></li></ul></div></div></td><td><div><div><p>The attribute to reset.</p></div></div></td><td><div><div><p>CreateVolumePermission</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Restore Address To Classic

`<ec2:restore-address-to-classic>`

Restores an elastic IP address that was previously moved to the EC2-VPC platform back to the
EC2-Classic platform.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Public Ip</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Elastic IP address.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#RestoreAddressToClassicResult">Restore Address To Classic Result</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Revoke Security Group Egress

`<ec2:revoke-security-group-egress>`

(EC2-VPC only) Removes one or more egress rules from a security group for EC2-VPC.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Group Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the security group.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Cidr Ip</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>CIDR IP address range.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ip Protocol</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>IP protocol name or number.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>From Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Start of port range for the TCP and UDP protocols, or an ICMP type number.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>To Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>End of port range for the TCP and UDP protocols, or an ICMP type number.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ip Permissions</strong></p></td><td><div><div><p>Array of <a href="#IpPermission">IP Permission</a></p></div></div></td><td><div><div><p>A set of IP permissions.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Source Security Group Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of a destination security group.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Source Security Group Owner Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>AWS account number for a destination security group.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Revoke Security Group Ingress

`<ec2:revoke-security-group-ingress>`

Removes one or more ingress rules from a security group.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Group Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the security group.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Group Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>EC2-Classic, default VPC - The name of the security group.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Cidr Ip</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>CIDR IP address range.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ip Protocol</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>IP protocol name (<code>tcp</code>, <code>udp</code>, <code>icmp</code>) or number.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>From Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Start of port range for the TCP and UDP protocols, or an ICMP type number.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>To Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The end of port range for the TCP and UDP protocols, or an ICMP code number.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ip Permissions</strong></p></td><td><div><div><p>Array of <a href="#IpPermission">IP Permission</a></p></div></div></td><td><div><div><p>A set of IP permissions.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Source Security Group Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>For EC2-Classic, default VPC, this is the name of the source security group.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Source Security Group Owner Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>For EC2-Classic, this is the AWS account ID of the source security group, if the source security group is in a different account.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Run Instances

`<ec2:run-instances>`

Launches the specified number of instances of an AMI for which you have permissions.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Image Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the AMI, which you can get by calling describe-images.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Min Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Minimum number of instances to launch.</p></div></div></td><td><div><div><p>1</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum number of instances to launch.</p></div></div></td><td><div><div><p>1</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Security Groups</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more security group names.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Security Group Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more security group IDs.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Keyname</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the key pair.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Subnet Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the subnet to launch the instance into.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Instance Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#Reservation">Reservation</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Start Instances

`<ec2:start-instances>`

Starts an Amazon EBS-backed AMI that you’ve previously stopped.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Instance Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more instance IDs.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#InstanceStateChange">Instance State Change</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Stop Instances

`<ec2:stop-instances>`

Stops an Amazon EBS-backed instance.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Instance Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more instance IDs.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Force</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Forces the instances to stop.</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#InstanceStateChange">Instance State Change</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Terminate Instances

`<ec2:terminate-instances>`

Shuts down one or more instances. This operation is idempotent; if you terminate an instance more
than once, each call succeeds. Terminated instances remain visible after termination (approximately
one hour).

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Instance Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more instance IDs.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#InstanceStateChange">Instance State Change</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Unassign IPv6 Addresses

`<ec2:unassign-ipv6-addresses>`

Unassigns one or more IPv6 addresses from a network interface.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Ipv6 Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>IPv6 addresses to unassign from the network interface.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Network Interface Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the network interface.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#UnassignIpv6AddressesResult">Unassign IPv6 Addresses Result</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Unassign Private IP Addresses

`<ec2:unassign-private-ip-addresses>`

Unassigns one or more secondary private IP addresses from a network interface.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Network Interface Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the network interface.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Private Ip Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Secondary private IP addresses to unassign from the network interface. You can specify this option multiple times to unassign more than one IP address.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

### Unmonitor Instances

`<ec2:unmonitor-instances>`

Disables detailed monitoring for a running instance.

Amazon EC2 Connector supports only the following parameters for this operation:

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Instance Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more instance IDs.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable in which to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#InstanceMonitoring">Instance Monitoring</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Configuration](#config)

#### Throws

See [Exception Throw List - 1](#exceptionthrows1)

## Types

Amazon EC2 Connector supports only the types that are documented.

### TLS

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Enabled Protocols</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A comma-separated list of protocols enabled for this context.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Enabled Cipher Suites</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A comma-separated list of cipher suites enabled for this context.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Trust Store</strong></p></td><td><div><div><p><a href="#TrustStore">Trust Store</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Store</strong></p></td><td><div><div><p><a href="#KeyStore">Key Store</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Revocation Check</strong></p></td><td><div><div><ul><li><p><a href="#standard-revocation-check">Standard Revocation Check</a></p></li><li><p><a href="#custom-ocsp-responder">Custom OCSP Responder</a></p></li><li><p><a href="#crl-file">CRL File</a></p></li></ul></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Trust Store

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The location of the truststore, which is resolved relative to the current classpath and file system, if possible.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The password used to protect the truststore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The type of truststore used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The algorithm used by the truststore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Insecure</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, no certificate validations are performed, which makes connections vulnerable to attacks. Use at your own risk.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Key Store

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The location of the keystore, which is resolved relative to the current classpath and file system, if possible.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The type of keystore used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>When the keystore contains many private keys, this attribute indicates the alias of the key that should be used. If not defined, the first key in the file will be used by default.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The password used to protect the private key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The password used to protect the keystore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The algorithm used by the keystore.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Standard Revocation Check

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Only End Entities</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Only verify the last element of the certificate chain.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Prefer Crls</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Try CRL instead of OCSP first.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>No Fallback</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Do not use the secondary checking method (the one not selected before).</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Soft Fail</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Avoid verification failure when the revocation server can not be reached or is busy.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Custom OCSP Responder

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Url</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The URL of the OCSP responder.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Cert Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Alias of the signing certificate for the OCSP response (must be in the trust store), if present.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### CRL File

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The path to the CRL file.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnection

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Fails Deployment</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>The reconnection strategy to use.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often to reconnect (in milliseconds).</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The number of reconnection attempts to make.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect Forever

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often in milliseconds to reconnect.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Expiration Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Idle Time</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>A scalar time value for the maximum amount of time a dynamic configuration instance can be idle before it’s eligible for expiration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>A time unit that qualifies the maxIdleTime attribute.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Allocate Address Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Allocation Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Assigned allocation ID that represents the allocation of the Elastic IP address used with instances in a VPC.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Domain</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies whether to use the Elastic IP address with instances in a VPC (<code>vpc</code>) or in EC2-Class (<code>standard</code>).</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Public Ip</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Elastic IP address.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Request ID Attribute

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Request Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Request ID included in the response</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Error Mapping

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Source</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ANY</p></li><li><p>REDELIVERY_EXHAUSTED</p></li><li><p>TRANSFORMATION</p></li><li><p>EXPRESSION</p></li><li><p>SECURITY</p></li><li><p>CLIENT_SECURITY</p></li><li><p>SERVER_SECURITY</p></li><li><p>ROUTING</p></li><li><p>CONNECTIVITY</p></li><li><p>RETRY_EXHAUSTED</p></li><li><p>TIMEOUT</p></li></ul></div></div></td><td><div><div><p>Error type to map.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Error type to use when the source error occurs.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Assign IPv6 Addresses Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Assigned Ipv6 Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>One or more IPv6 addresses assigned to the specified network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Network Interface Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### IAM Instance Profile Association

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Association Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the association</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Iam Instance Profile</strong></p></td><td><div><div><p><a href="#IamInstanceProfile">IAM Instance Profile</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>State</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>State of the association</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Timestamp</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Time the IAM instance profile was associated with the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### IAM Instance Profile

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ARN of the instance profile</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the instance profile</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Volume Attachment

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Attach Time</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Timestamp of when the attachment was initiated</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Delete On Termination</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to delete the EBS volume when the instance is terminated</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Device</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the device</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>State</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Attachment state of the volume</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Volume Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the volume</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### IP Permission

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>From Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Start of port range for the TCP and UDP protocols, or an ICMP/ICMPv6 type number.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ip Protocol</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the IP protocol. Valid values include:</p></div><div><ul><li><p><code>tcp</code></p></li><li><p><code>udp</code></p></li><li><p><code>icmp</code></p></li><li><p><code>icmpv6</code></p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ipv4 Ranges</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>IPv4 ranges.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ipv6 Ranges</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>IPv6 ranges.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Prefix List Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Prefix list IDs.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>To Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>End of the port range for the TCP and UDP protocols, or an ICMP/ICMPv6 code.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>User Id Group Pairs</strong></p></td><td><div><div><p>Array of <a href="#UserIdGroupPair">User ID Group Pair</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### User ID Group Pair

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Group Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the security group.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Group Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the security group. Use this parameter for a security group in EC2-Classic or a default VPC only.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Peering Status</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>If applicable, status of the VPC peering connection.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>User Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>AWS account ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Vpc Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>If applicable, VPC ID for the referenced security group.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Vpc Peering Connection Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>VPC peering connection ID, if applicable.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Key Pair

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Key Fingerprint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SHA-1 digest of the DER encoded private key if CreateKeyPair was used to create the key pair. If ImportKeyPair was used to create the key pair, this is the MD5 public key fingerprint as described in section 4 of RFC4716.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Material</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the key pair.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Network Interface

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Association</strong></p></td><td><div><div><p><a href="#NetworkInterfaceAssociation">Network Interface Association</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Attachment</strong></p></td><td><div><div><p><a href="#NetworkInterfaceAttachment">Network Interface Attachment</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Availability Zone</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Availability zone</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Description</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Description for the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Groups</strong></p></td><td><div><div><p>Array of <a href="#GroupIdentifier">Group Identifier</a></p></div></div></td><td><div><div><p>Security groups for the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Interface Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Type of network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ipv6 Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>IPv6 addresses associated with the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Mac Address</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>MAC address of the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Network Interface Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Owner Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>AWS account ID of the owner of the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Private Dns Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the private DNS</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Private Ip Address</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>IPv4 address of the network interface within the subnet</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Private Ip Addresses</strong></p></td><td><div><div><p>Array of <a href="#NetworkInterfacePrivateIpAddress">Network Interface Private IP Address</a></p></div></div></td><td><div><div><p>Private IPv4 addresses associated with the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Requester Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Entity ID that launched the instance on your behalf</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Requester Managed</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether the network interface is managed by AWS</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Source Dest Check</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to validate traffic to or from the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Status</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Status of the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Subnet Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the subnet</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Tag Set</strong></p></td><td><div><div><p>Array of <a href="#Tag">Tag</a></p></div></div></td><td><div><div><p>Tags assigned to the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Vpc Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the VPC</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Network Interface Association

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Allocation Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Allocation ID</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Association Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Association ID</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ip Owner Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Elastic IP address owner ID</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Public Dns Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the public DNS</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Public Ip</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Elastic IP address bound to the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Network Interface Attachment

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Attach Time</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Time the attachment was initiated.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Attachment Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Network interface attachment ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Delete On Termination</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, deletes the network interface when the instance is terminated.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Device Index</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Device index of the network interface attachment on the instance.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the instance.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Instance Owner Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>AWS account ID of the instance owner.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Status</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Attachment state. Valid values include:</p></div><div><ul><li><p><code>attaching</code></p></li><li><p><code>attached</code></p></li><li><p><code>detaching</code></p></li><li><p><code>detached</code></p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Group Identifier

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Group Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the security group</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Group Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the security group</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Network Interface Private IP Address

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Association</strong></p></td><td><div><div><p><a href="#NetworkInterfaceAssociation">Network Interface Association</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Primary</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, the IPv4 address is the primary private IPv4 address of the network interface.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Private Dns Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the private DNS.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Private Ip Address</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Private IPv4 address.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Tag

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Key of the tag. Tag keys are case-sensitive and have a maximum of 127 Unicode characters. The tag key cannot begin with <code>aws:</code></p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Value of the tag. Tag values are case-sensitive and have a maximum of 255 Unicode characters.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Private IP Address Specification

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Primary</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, the IPv4 address is the primary private IPv4 address. There can be only one primary IPv4.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Private Ip Address</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Private IPv4 addresses.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Snapshot

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Data Encryption Key Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Data encryption key identifier for the snapshot.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Description</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Description of the snapshot.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Encrypted</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, the snapshot is encrypted.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Kms Key Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ARN of the AWS Key Management Service (AWS KMS) customer key (CMK) used to protect the volume encryption key for the parent volume.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Owner Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>AWS owner alias from the Amazon-maintained list. This is not the AWS account alias that was set using the IAM console.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Owner Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>AWS account ID of the snapshot owner.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Progress</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Percentage of progress of the snapshot.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Snapshot Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the snapshot.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Start Time</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Time when the snapshot was initiated.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>State</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The state of the snapshot. Valid values include:</p></div><div><ul><li><p><code>pending</code></p></li><li><p><code>completed</code></p></li><li><p><code>error</code></p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>State Message</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Displays details about the state of the snapshot to help you diagnose why an error occurs.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Tags</strong></p></td><td><div><div><p>Array of <a href="#Tag">Tag</a></p></div></div></td><td><div><div><p>Tags associated with the snapshot.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Volume Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the volume that was used to create the snapshot.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Volume Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Size of the volume in GiB.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Volume

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Attachments</strong></p></td><td><div><div><p>Array of <a href="#VolumeAttachment">Volume Attachment</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Availability Zone</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Availability zone for the volume.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Create Time</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Time</p></div></div></td><td><div><div><p>Time the creation of the volume is initiated.</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Encrypted</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, the volume is encrypted.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Iops</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Number of I/O operation per second that the volume supports.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Kms Key Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ARN of the AWS Key Management Service (AWS KMS) customer key (CMK) used to protect the volume encryption key for the parent volume.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Size of the volume in GiB.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Snapshot Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the snapshot.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>State</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>State of the volume. String can be:</p></div><div><ul><li><p><code>creating</code></p></li><li><p><code>available</code></p></li><li><p><code>in-use</code></p></li><li><p><code>deleting</code></p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Tags</strong></p></td><td><div><div><p>Array of <a href="#Tag">Tag</a></p></div></div></td><td><div><div><p>Tags associated with the volume</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Volume Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the volume</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Volume Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Volume type. String can be:</p></div><div><ul><li><p><code>standard</code></p></li><li><p><code>io1</code></p></li><li><p><code>io2</code></p></li><li><p><code>gp2</code></p></li><li><p><code>sc1</code></p></li><li><p><code>st1</code></p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Address

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Allocation Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Allocation ID</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Association Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the association of the address with a VPC instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Domain</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies whether to use the Elastic IP address with instances in a VPC (<code>vpc</code>) or in EC2-Class (<code>standard</code>)</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the instance the address is associated with</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Network Interface Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Network Interface Owner Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the AWS account that owns the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Private Ip Address</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Private IP address that is associated with the Elastic IP address</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Public Ip</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Elastic IP address</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Filter

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>(DEPRECATED) Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Use the <strong>Filter Name</strong> field instead. Name of the filter. Filter names are case-sensitive.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Filter Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the filter. Filter names are case-sensitive.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Values</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Filter values, which are case-sensitive</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Availability Zone

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Messages</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Messages about the availability zone</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Region Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the region</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>State</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>State of the availability zone. Valid values include:</p></div><div><ul><li><p><code>available</code></p></li><li><p><code>information</code></p></li><li><p><code>impaired</code></p></li><li><p><code>unavailable</code></p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Zone Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the availability zone</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Image Attribute

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Block Device Mappings</strong></p></td><td><div><div><p>Array of <a href="#BlockDeviceMapping">Block Device Mapping</a></p></div></div></td><td><div><div><p>Block device mapping entries.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Description</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Description for the image.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Image Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the image.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Kernel Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the kernel associated with the image.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Launch Permissions</strong></p></td><td><div><div><p>Array of <a href="#LaunchPermission">Launch Permission</a></p></div></div></td><td><div><div><p>Launch permissions associated with the AMI.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Product Codes</strong></p></td><td><div><div><p>Array of <a href="#ProductCode">Product Code</a></p></div></div></td><td><div><div><p>Product codes associated with the AMI.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ramdisk Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>RAM disk associated with the image. This parameter applies only to machine images.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sriov Net Support</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Whether enhanced networking with the Intel 82599 Virtual Function interface is enabled.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Block Device Mapping

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Device Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the device</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ebs</strong></p></td><td><div><div><p><a href="#EbsBlockDevice">EBS Block Device</a></p></div></div></td><td><div><div><p>Used to automatically set up EBS volumes when the instance is launched</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>No Device</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specify a device to suppress in the block device mapping of the AMI</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Virtual Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Virtual device name</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### EBS Block Device

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Delete On Termination</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, the EBS volume is deleted when the instance is terminated</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Encrypted</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Determines whether the encryption state of an EBS volume is changed when it is restored from a backing snapshot</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Iops</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Number of I/O operations per second the volume supports</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Snapshot Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the snapshot</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Volume Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Size of the volume in GiB</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Volume Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Type of volume. Valid values include:</p></div><div><ul><li><p><code>standard</code></p></li><li><p><code>io1</code></p></li><li><p><code>io2</code></p></li><li><p><code>gp2</code></p></li><li><p><code>sc1</code></p></li><li><p><code>st1</code></p></li></ul></div></div></td><td><div><div><p><code>gp2</code></p></div></div></td><td><div></div></td></tr></tbody></table>

### Launch Permission

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Group</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the group</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>User Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>AWS account ID</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Product Code

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Product Code Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Product code ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Product Code Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Product code type. Valid values include:</p></div><div><ul><li><p><code>devpay</code></p></li><li><p><code>marketplace</code></p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Image

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Architecture</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Architecture of the image.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Block Device Mappings</strong></p></td><td><div><div><p>Array of <a href="#BlockDeviceMapping">Block Device Mapping</a></p></div></div></td><td><div><div><p>Block device mapping entries.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Creation Date</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Date and time the image was created.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Description</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ena Support</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, enhanced networking with ENA is enabled.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Hypervisor</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Hypervisor type of the image.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Image Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>AMI ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Image Location</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Location of the AMI.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Image Owner Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>AWS account alias, or AWS account ID of the AMI owner.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Image Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Type of image. Valid values include:</p></div><div><ul><li><p><code>machine</code></p></li><li><p><code>kernel</code></p></li><li><p><code>ramdisk</code></p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Kernel Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the kernel associated with the image, if applicable.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the AMI provided when the image was created.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Owner Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>AWS account ID of the image owner.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Platform</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>For Windows AMIs, this value is set to <code>windows</code>, otherwise, it is left blank.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Product Codes</strong></p></td><td><div><div><p>Array of <a href="#ProductCode">Product Code</a></p></div></div></td><td><div><div><p>Product codes associated with the AMI.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Public</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, the image has <code>public</code> launch permissions; if <code>false</code>, the image has only implicit and explicit launch permissions.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ramdisk Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the RAM disk associated with the image. This parameter is applicable only to <code>machine</code> image types.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Root Device Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Device name of the root device volume, for example: <code>/dev/sda1</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Root Device Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Type of root device used by the AMI. Valid values include:</p></div><div><ul><li><p><code>ebs</code></p></li><li><p><code>instance-store</code></p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sriov Net Support</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Whether enhanced networking with the Intel 82599 Virtual Function interface is enabled.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>State</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>State of the image.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>State Reason</strong></p></td><td><div><div><p><a href="#StateReason">State Reason</a></p></div></div></td><td><div><div><p>Reason for the state change.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Tags</strong></p></td><td><div><div><p>Array of <a href="#Tag">Tag</a></p></div></div></td><td><div><div><p>Tags associated with the image.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Virtualization Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Type of virtualization of the AMI. Valid values include:</p></div><div><ul><li><p><code>hvm</code></p></li><li><p><code>paravirtual</code></p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### State Reason

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Code</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Reason code for the state change.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Message for the state change:</p></div><div><ul><li><p><code>Server.InsufficientInstanceCapacity</code><br>There was insufficient capacity available to satisfy the launch request.</p></li><li><p><code>Server.InternalError</code><br>An internal error caused the instance to terminate during launch.</p></li><li><p><code>Server.ScheduledStop</code><br>The instance was stopped due to a scheduled retirement.</p></li><li><p><code>Server.SpotInstanceShutdown</code><br>The instance was stopped because the number of Spot requests with a maximum price equal to or higher than the Spot price exceeded available capacity or because of an increase in the Spot price.</p></li><li><p><code>Server.SpotInstanceTermination</code><br>The instance was terminated because the number of Spot requests with a maximum price equal to or higher than the Spot price exceeded available capacity or because of an increase in the Spot price.</p></li><li><p><code>Client.InstanceInitiatedShutdown</code><br>The instance was shut down using the shutdown -h command from the instance.</p></li><li><p><code>Client.InstanceTerminated</code><br>The instance was terminated or rebooted during AMI creation.</p></li><li><p><code>Client.InternalError</code><br>Client error caused the instance to terminate during launch.</p></li><li><p><code>Client.InvalidSnapshot.NotFound</code><br>Specified snapshot was not found.</p></li><li><p><code>Client.UserInitiatedHibernate</code><br>Hibernation was initiated on the instance.</p></li><li><p><code>Client.UserInitiatedShutdown</code><br>Instance was shut down using the Amazon EC2 API.</p></li><li><p><code>Client.VolumeLimitExceeded</code><br>Limit on the number of EBS volumes or total storage was exceeded. Decrease usage or request an increase in your account limits.</p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Instance Attribute

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Block Device Mappings</strong></p></td><td><div><div><p>Array of <a href="#InstanceBlockDeviceMapping">Instance Block Device Mapping</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Disable Api Termination</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If the value is <code>true</code>, the instance can’t be terminated using the Amazon EC2 console, CLI, or API. If the value is <code>false</code>, you can terminate the instance using the Amazon EC2 console, CLI, or API.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ebs Optimized</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether to optimize the instance for Amazon EBS I/O. This is not available with all instance types, as there additional usage charges associated with using an EBS Optimized instance.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ena Support</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, enhanced networking with ENA is enabled.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Groups</strong></p></td><td><div><div><p>Array of <a href="#GroupIdentifier">Group Identifier</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Instance Initiated Shutdown Behavior</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies whether to stop or terminate the instance when shutdown is initiated from the instance.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Instance Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Type of instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Kernel Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the kernel associated with the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Product Codes</strong></p></td><td><div><div><p>Array of <a href="#ProductCode">Product Code</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ramdisk Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the RAM disk associated with the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Root Device Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Device name of the root device volume</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Source Dest Check</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>A value of <code>true</code> means that source or destination checking is enabled. A value of <code>false</code> means that source or destination checking is disabled. The value must be <code>false</code> for an instance that is launched in a VPC to perform NAT.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sriov Net Support</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Whether enhanced networking with the Intel 82599 Virtual Function interface is enabled.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>User Data</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>User data.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Instance Block Device Mapping

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Device Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the device</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ebs</strong></p></td><td><div><div><p><a href="#EbsInstanceBlockDevice">EBS Instance Block Device</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### EBS Instance Block Device

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Attach Time</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Timestamp for when the attachment was initiated.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Delete On Termination</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether to delete the instance upon termination.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Status</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>State of the attachment. Valid values include:</p></div><div><ul><li><p><code>attaching</code></p></li><li><p><code>attached</code></p></li><li><p><code>detaching</code></p></li><li><p><code>detached</code></p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Volume Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the volume.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Instance Status

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Availability Zone</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Availability zone for the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Events</strong></p></td><td><div><div><p>Array of <a href="#InstanceStatusEvent">Instance Status Event</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Instance State</strong></p></td><td><div><div><p><a href="#InstanceState">Instance State</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Instance Status</strong></p></td><td><div><div><p><a href="#InstanceStatusSummary">Instance Status Summary</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>System Status</strong></p></td><td><div><div><p><a href="#InstanceStatusSummary">Instance Status Summary</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Instance Status Event

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Code</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Code for the event. Valid values include:</p></div><div><ul><li><p><code>instance-reboot</code></p></li><li><p><code>system-reboot</code></p></li><li><p><code>system-maintenance</code></p></li><li><p><code>instance-retirement</code></p></li><li><p><code>instance-stop</code></p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Description</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Description of the event.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Not After</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Specifies the latest scheduled time the event can end.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Not Before</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Specifies the earliest scheduled time the event can start.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Instance State

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Code</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>16-bit unsigned integer state code of the instance. Valid values include:</p></div><div><ul><li><p><code>0 : pending</code></p></li><li><p><code>16 : running</code></p></li><li><p><code>32 : shutting-down</code></p></li><li><p><code>48 : terminated</code></p></li><li><p><code>64 : stopping</code></p></li><li><p><code>80 : stopped</code></p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Instance Status Summary

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Details</strong></p></td><td><div><div><p>Array of <a href="#InstanceStatusDetails">Instance Status Details</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Status</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Status of the instance. Valid values include:</p></div><div><ul><li><p><code>ok</code></p></li><li><p><code>impaired</code></p></li><li><p><code>insufficient-data</code></p></li><li><p><code>not-applicable</code></p></li><li><p><code>initializing</code></p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Instance Status Details

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Impaired Since</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Timestamp of the status check failure.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Type of the instance status. Valid value is <code>reachability</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Status</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Status of the instance. Valid values include:</p></div><div><ul><li><p><code>passed</code></p></li><li><p><code>failed</code></p></li><li><p><code>insufficient-data</code></p></li><li><p><code>initializing</code></p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reservation

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Group Names</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Names of the groups</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Groups</strong></p></td><td><div><div><p>Array of <a href="#GroupIdentifier">Group Identifier</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Instances</strong></p></td><td><div><div><p>Array of <a href="#Instance">Instance</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Owner Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the AWS account that owns the reservation</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Requester Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the requester that launched the instances, for example, AWS Management Console</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reservation Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the reservation</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Instance

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Ami Launch Index</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>AMI launch index that to use to find this instance in the launch group</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Architecture</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Image architecture. Valid values include:</p></div><div><ul><li><p><code>i386</code></p></li><li><p><code>x86_64</code></p></li><li><p><code>arm64</code></p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Block Device Mappings</strong></p></td><td><div><div><p>Array of <a href="#InstanceBlockDeviceMapping">Instance Block Device Mapping</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Client Token</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Idempotency token that was provided when the instance was launched</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Cpu Options</strong></p></td><td><div><div><p><a href="#CpuOptions">CPU Options</a></p></div></div></td><td><div><div><p>CPU options for the instance.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ebs Optimized</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether to optimize the instance for Amazon EBS I/O. This is not available with all instance types, as there additional usage charges associated with using an EBS Optimized instance.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ena Support</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to enable enhanced networking with ENA</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Hypervisor</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Hypervisor type of the instance. Valid values include:</p></div><div><ul><li><p><code>ovm</code></p></li><li><p><code>xen</code><br>The <code>xen</code> value is used for both Xen and Nitro hypervisors</p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Iam Instance Profile</strong></p></td><td><div><div><p><a href="#IamInstanceProfile">IAM Instance Profile</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Image Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the AMI used to launch the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Instance Lifecycle</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the lifecycle of the instance. Valid values include:</p></div><div><ul><li><p><code>spot</code></p></li><li><p><code>scheduled</code></p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Instance Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Type of instance. See the <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_Instance.html">Amazon API Reference</a> for valid values.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Kernel Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the kernel associated with the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the key pair associated with the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Launch Time</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Time the instance was launched</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Monitoring</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Monitoring for the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Network Interfaces</strong></p></td><td><div><div><p>Array of <a href="#InstanceNetworkInterface">Instance Network Interface</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Placement</strong></p></td><td><div><div><p><a href="#Placement">Placement</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Platform</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Valid value is <code>Windows</code> for instances launched on a Windows platform. Otherwise, leave this value blank.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Private Dns Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>For IPv4, this is the private DNS hostname assigned to the instance. The DNS hostname can only be used inside the Amazon EC2 network and is not available until the instance is in the <code>running</code> state.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Private Ip Address</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Private IPv4 address assigned to the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Product Codes</strong></p></td><td><div><div><p>Array of <a href="#ProductCode">Product Code</a></p></div></div></td><td><div><div><p>Product codes attached to the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Public Dns Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Public DNS name</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Public Ip Address</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Public IP address assigned to the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ramdisk Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the RAM disk associated with the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Root Device Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the root device volume</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Root Device Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Type of the root device used by the AMI. Valid values include:</p></div><div><ul><li><p><code>ebs</code></p></li><li><p><code>instance-store</code></p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Security Groups</strong></p></td><td><div><div><p>Array of <a href="#GroupIdentifier">Group Identifier</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Source Dest Check</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>A value of <code>true</code> means that source or destination checking is enabled. A value of <code>false</code> means that source or destination checking is disabled. The value must be <code>false</code> for an instance that is launched in a VPC to perform NAT.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Spot Instance Request Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the request</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sriov Net Support</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Whether enhanced networking with the Intel 82599 Virtual Function interface is enabled.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>State</strong></p></td><td><div><div><p><a href="#InstanceState">Instance State</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>State Reason</strong></p></td><td><div><div><p><a href="#StateReason">State Reason</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>State Transition Reason</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Subnet Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the subnet the instance is running in</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Tags</strong></p></td><td><div><div><p>Array of <a href="#Tag">Tag</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Virtualization Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Virtualization type of the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Vpc Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the VPC the instance is running in</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### CPU Options

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Core Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Number of CPU cores for the instance.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Threads Per Core</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Number of threads per CPU core.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Instance Network Interface

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Association</strong></p></td><td><div><div><p><a href="#InstanceNetworkInterfaceAssociation">Instance Network Interface Association</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Attachment</strong></p></td><td><div><div><p><a href="#InstanceNetworkInterfaceAttachment">Instance Network Interface Attachment</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Description</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Description of the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Groups</strong></p></td><td><div><div><p>Array of <a href="#GroupIdentifier">Group Identifier</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ipv6 Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>IPv6 addresses associated with the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Mac Address</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>MAC address of the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Network Interface Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Owner Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the AWS account that created the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Private Dns Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the private DNS</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Private Ip Address</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>IPv4 address of the network interface that is within the subnet</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Private Ip Addresses</strong></p></td><td><div><div><p>Array of <a href="#InstancePrivateIpAddress">Instance Private IP Address</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Source Dest Check</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>A value of <code>true</code> means that source or destination checking is enabled. A value of <code>false</code> means that source or destination checking is disabled. The value must be <code>false</code> for an instance that is launched in a VPC to perform NAT.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Status</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Network interface status. Valid values are:</p></div><div><ul><li><p><code>available</code></p></li><li><p><code>associated</code></p></li><li><p><code>attaching</code></p></li><li><p><code>in-use</code></p></li><li><p><code>detaching</code></p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Subnet Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the subnet</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Vpc Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the VPC</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Instance Network Interface Association

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Ip Owner Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the Elastic IP address owner</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Public Dns Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Public DNS name</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Public Ip</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Public IP address or Elastic IP address that is bound to the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Instance Network Interface Attachment

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Attach Time</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Timestamp of when the attachment was initiated</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Attachment Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the network interface attachment</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Delete On Termination</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to delete the instance when it’s terminated</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Device Index</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Index of the device that is on the instance for the network interface attachment</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Status</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>State of the attachment</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Instance Private IP Address

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Association</strong></p></td><td><div><div><p><a href="#InstanceNetworkInterfaceAssociation">Instance Network Interface Association</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Primary</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, designates this IPv4 address as the primary private IP address of the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Private Dns Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Private IPv4 DNS name</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Private Ip Address</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Private IPv4 address of the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Placement

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Affinity</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Affinity setting for the instance on the dedicated host</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Availability Zone</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Availability Zone of the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Group Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the placement group that contains the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Host Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the dedicated host</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Tenancy</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Tenancey of the instance, if the instance is running in a VPC</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Key Pair Info

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Key Fingerprint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SHA-1 digest of the DER encoded private key if CreateKeyPair was used to create the key pair. If ImportKeyPair was used to create the key pair, this is the MD5 public key fingerprint as described in section 4 of RFC4716.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the key pair</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Move Address Status

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Move Status</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Status of the Elastic IP address to move to the EC2-VPC platform, or to restore to the EC2-Classic platform. Valid values include:</p></div><div><ul><li><p><code>movingToVpc</code></p></li><li><p><code>restoringToClassic</code></p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Public Ip</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Elastic IP address</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable In Memory Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Initial Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The number of instances to initially keep in memory to consume the stream and provide random access to it. If the stream contains more data than can fit into this buffer, then the buffer expands according to <strong>Buffer size increment</strong>, with an upper limit of maxInMemorySize. Default value is 100 instances.</p></div></div></td><td><div><div><p><code>100</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Size Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer should not expand, meaning that a <code>STREAM_MAXIMUM_SIZE_EXCEEDED</code> error is raised when the buffer gets full. Default value is 100 instances.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of memory to use. If more than that is used then a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised. A value lower than or equal to zero means no limit.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable File Store Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max in Memory Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum number of instances to keep in memory. If more than that is required, content starts to buffer on disk.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>The unit in which maxInMemorySize is expressed</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Describe Network Interface Attribute Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Attachment</strong></p></td><td><div><div><p><a href="#NetworkInterfaceAttachment">Network Interface Attachment</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Description</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Description of the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Groups</strong></p></td><td><div><div><p>Array of <a href="#GroupIdentifier">Group Identifier</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Network Interface Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Source Dest Check</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>A value of <code>true</code> means that source or destination checking is enabled. A value of <code>false</code> means that source or destination checking is disabled. The value must be <code>false</code> for an instance that is launched in a VPC to perform NAT.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Region

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Endpoint of the Region service</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Region Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the region</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Security Group Reference

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Group Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the security group</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Referencing Vpc Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the VPC with the referenced security group</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Vpc Peering Connection Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the VPC peering connection</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Security Group

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Description</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Description for the security group</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Group Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the security group</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Group Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the security group</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ip Permissions</strong></p></td><td><div><div><p>Array of <a href="#IpPermission">IP Permission</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ip Permissions Egress</strong></p></td><td><div><div><p>Array of <a href="#IpPermission">IP Permission</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Owner Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>AWS account ID of the security group owner</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Tags</strong></p></td><td><div><div><p>Array of <a href="#Tag">Tag</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Vpc Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the security group VPC</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Describe Snapshot Attribute Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Create Volume Permissions</strong></p></td><td><div><div><p>Array of <a href="#CreateVolumePermission">Create Volume Permission</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Product Codes</strong></p></td><td><div><div><p>Array of <a href="#ProductCode">Product Code</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Snapshot Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the snapshot</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Create Volume Permission

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Group</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Group to add or remove. Valid value is <code>all</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>User Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>AWS account ID to add or remove.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Stale Security Group

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Description</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Description for the security group</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Group Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the security group</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Group Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the security group</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Stale Ip Permissions</strong></p></td><td><div><div><p>Array of <a href="#StaleIpPermission">Stale IP Permission</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Stale Ip Permissions Egress</strong></p></td><td><div><div><p>Array of <a href="#StaleIpPermission">Stale IP Permission</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Vpc Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the security group VPC</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Stale IP Permission

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>From Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Start of the port range for the TCP and UDP protocols. Can also be an ICMP type number. A value of <code>-1</code> indicates all ICMP types.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ip Protocol</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>IP protocol name for <code>tcip</code>, <code>udp</code>, and <code>icmp</code>, or a protocol number. Does not apply to stale security group rules.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ip Ranges</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>IP ranges. Does not apply to stale security group rules.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Prefix List Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Prefix list IDs. Does not apply to stale security group rules.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>To Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>End of the port range for the TCP and UDP protocols. Can also be an ICMP type number. A value of <code>-1</code> indicates all ICMP types.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>User Id Group Pairs</strong></p></td><td><div><div><p>Array of <a href="#UserIdGroupPair">User ID Group Pair</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Tag Description

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Tag key</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Resource Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the resource</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Resource Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Type of the resource</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Tag value</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Describe Volume Attribute Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Auto Enable IO</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>State of the autoEnableIO attribute</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Product Codes</strong></p></td><td><div><div><p>Array of <a href="#ProductCode">Product Code</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Volume Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the volume</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Volume Status Item

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Actions</strong></p></td><td><div><div><p>Array of <a href="#VolumeStatusAction">Volume Status Action</a></p></div></div></td><td><div><div><p>Details of the operation</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Availability Zone</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Volume’s availability zone</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Events</strong></p></td><td><div><div><p>Array of <a href="#VolumeStatusEvent">Volume Status Event</a></p></div></div></td><td><div><div><p>List of events associated with the volume</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Volume Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the volume</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Volume Status</strong></p></td><td><div><div><p><a href="#VolumeStatusInfo">Volume Status Info</a></p></div></div></td><td><div><div><p>Status of the volume</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Volume Status Action

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Code</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Code that identifies the operation</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Description</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Description of the operation</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Event Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the event associated with the operation</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Event Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Type of event associated with the operation</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Volume Status Event

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Description</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Description of the event</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Event Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the event</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Event Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Type of event</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Not After</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Timestamp for the latest end time of the event</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Not Before</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Timestamp for the earliest start of the event</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Volume Status Info

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Details</strong></p></td><td><div><div><p>Array of <a href="#VolumeStatusDetails">Volume Status Details</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Status</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Intended status of the volume status</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Volume Status Details

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the volume</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Status</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Status of the volume (<code>ok</code>, <code>impaired</code>, <code>insufficient-data</code>)</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Volume Modification

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>End Time</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Completion or failure time of the modification.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Modification State</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Current state of the modification (<code>modifying</code>, <code>optimizing</code>, <code>completed</code>, <code>failed</code>). For unmodified volumes, the state is <code>null</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Original Iops</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Original IOPS rate of the volume.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Original Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Original size of the volume in G1B.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Original Volume Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Original EBS volume type of the volume.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Progress</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Progress of the volume modification from 0 to 100 percent complete.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Start Time</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Start time of the modification.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Status Message</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Status message about the modification progress.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Iops</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Target IOPS rate of the volume.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Target size of the volume in GiB.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Volume Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Target EBS volume type of the volume.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Volume Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the volume.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Get Console Output Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Output</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Base-64-encoded console output</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Timestamp</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Timestamp of when the output was last updated</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Get Console Screenshot Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Image Data</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Data that constitutes the image</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Get Password Data Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the Windows instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password Data</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password of the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Timestamp</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Timestamp of when the data was last updated</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Import Key Pair Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Key Fingerprint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SHA-1 digest of the DER encoded private key if CreateKeyPair was used to create the key pair. If ImportKeyPair was used to create the key pair, this is the MD5 public key fingerprint as described in section 4 of RFC4716.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the key pair</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Instance Monitoring

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Monitoring</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Monitoring for the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Move Address To VPC Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Allocation Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Elastic IP address allocation ID</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Status</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Status for the move of the IP address. Valid values include:</p></div><div><ul><li><p>MoveInProgress</p></li><li><p>InVpc</p></li><li><p>InClassic</p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Restore Address To Classic Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Public Ip</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Elastic IP address</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Status</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Status of the IP address move</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Instance State Change

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Current State</strong></p></td><td><div><div><p><a href="#InstanceState">Instance State</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Instance Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the instance</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Previous State</strong></p></td><td><div><div><p><a href="#InstanceState">Instance State</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Unassign IPv6 Addresses Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Network Interface Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Unassigned Ipv6 Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>IPv6 addresses to unassign from the network interface</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## Exception Throw List - 1

- EC2:ACCESS\_DENIED

- EC2:ACTIVE\_VPC\_PEERING\_CONNECTION\_PER\_VPC\_LIMIT\_EXCEEDED

- EC2:ADDRESS\_LIMIT\_EXCEEDED

- EC2:ASN\_CONFLICT

- EC2:ATTACHMENT\_LIMIT\_EXCEEDED

- EC2:AUTH\_FAILURE

- EC2:BLOCKED

- EC2:BOOT\_FOR\_VOLUME\_TYPE\_UNSUPPORTED

- EC2:BUNDLING\_IN\_PROGRESS

- EC2:CANNOT\_DELETE

- EC2:CIDR\_CONFLICT

- EC2:CONCURRENT\_SNAPSHOT\_LIMIT\_EXCEEDED

- EC2:CONCURRENT\_TAG\_ACCESS

- EC2:CONNECTIVITY

- EC2:CUSTOMER\_GATEWAY\_LIMIT\_EXCEEDED

- EC2:CUSTOMER\_KEY\_HAS\_BEEN\_REVOKED

- EC2:DEFAULT\_VPC\_ALREADY\_EXISTS

- EC2:DELETE\_CONVERSION\_TASK\_ERROR

- EC2:DEPENDENCY\_VIOLATION

- EC2:DISALLOWED\_FOR\_DEDICATED\_TENANCY\_NETWORK

- EC2:DISK\_IMAGE\_SIZE\_TOO\_LARGE

- EC2:DRY\_RUN\_OPERATION

- EC2:EIP\_MIGRATED\_TO\_VPC

- EC2:ENCRYPTED\_VOLUMES\_NOT\_SUPPORTED

- EC2:FILTER\_LIMIT\_EXCEEDED

- EC2:FLEET\_NOT\_IN\_MODIFIABLE\_STATE

- EC2:FLOW\_LOG\_ALREADY\_EXISTS

- EC2:FLOW\_LOGS\_LIMIT\_EXCEEDED

- EC2:GATEWAY\_NOT\_ATTACHED

- EC2:HOST\_ALREADY\_COVERED\_BY\_RESERVATION

- EC2:HOST\_LIMIT\_EXCEEDED

- EC2:IDEMPOTENT\_INSTANCE\_TERMINATED

- EC2:IDEMPOTENT\_PARAMETER\_MISMATCH

- EC2:ILLEGAL\_KEY\_EXCEPTION

- EC2:INACCESSIBLE\_STORAGE\_LOCATION

- EC2:INCOMPATIBLE\_HOST\_REQUIREMENTS

- EC2:INCOMPLETE\_SIGNATURE

- EC2:INCORRECT\_INSTANCE\_STATE

- EC2:INCORRECT\_STATE

- EC2:INSTANCE\_ALREADY\_LINKED

- EC2:INSTANCE\_LIMIT\_EXCEEDED

- EC2:INSUFFICIENT\_ADDRESS\_CAPACITY

- EC2:INSUFFICIENT\_CAPACITY

- EC2:INSUFFICIENT\_CAPACITY\_ON\_HOST

- EC2:INSUFFICIENT\_FREE\_ADDRESSES\_IN\_SUBNET

- EC2:INSUFFICIENT\_HOST\_CAPACITY

- EC2:INSUFFICIENT\_INSTANCE\_CAPACITY

- EC2:INSUFFICIENT\_RESERVED\_INSTANCE\_CAPACITY

- EC2:INSUFFICIENT\_RESERVED\_INSTANCES\_CAPACITY

- EC2:INTERNAL\_ERROR

- EC2:INTERNAL\_FAILURE

- EC2:INTERNET\_GATEWAY\_LIMIT\_EXCEEDED

- EC2:INVALID\_ACTION

- EC2:INVALID\_ADDRESS\_ID\_NOT\_FOUND

- EC2:INVALID\_ADDRESS\_LOCKED

- EC2:INVALID\_ADDRESS\_MALFORMED

- EC2:INVALID\_ADDRESS\_NOT\_FOUND

- EC2:INVALID\_AFFINITY

- EC2:INVALID\_ALLOCATION\_ID\_NOT\_FOUND

- EC2:INVALID\_AMI\_ATTRIBUTE\_ITEM\_VALUE

- EC2:INVALID\_AMI\_NAME\_DUPLICATE

- EC2:INVALID\_AMI\_NAME\_MALFORMED

- EC2:INVALID\_AMIID\_MALFORMED

- EC2:INVALID\_AMIID\_NOT\_FOUND

- EC2:INVALID\_AMIID\_UNAVAILABLE

- EC2:INVALID\_ASSOCIATION\_ID\_NOT\_FOUND

- EC2:INVALID\_ATTACHMENT\_ID\_NOT\_FOUND

- EC2:INVALID\_ATTACHMENT\_NOT\_FOUND

- EC2:INVALID\_AUTO\_PLACEMENT

- EC2:INVALID\_AVAILABILITY\_ZONE

- EC2:INVALID\_BLOCK\_DEVICE\_MAPPING

- EC2:INVALID\_BUNDLE\_ID\_NOT\_FOUND

- EC2:INVALID\_CHARACTER

- EC2:INVALID\_CIDR\_IN\_USE

- EC2:INVALID\_CLIENT\_TOKEN

- EC2:INVALID\_CLIENT\_TOKEN\_ID

- EC2:INVALID\_CONVERSION\_TASK\_ID

- EC2:INVALID\_CONVERSION\_TASK\_ID\_MALFORMED

- EC2:INVALID\_CUSTOMER\_GATEWAY\_DUPLICATE\_IP\_ADDRESS

- EC2:INVALID\_CUSTOMER\_GATEWAY\_ID\_MALFORMED

- EC2:INVALID\_CUSTOMER\_GATEWAY\_ID\_NOT\_FOUND

- EC2:INVALID\_CUSTOMER\_GATEWAY\_STATE

- EC2:INVALID\_DEVICE\_IN\_USE

- EC2:INVALID\_DHCP\_OPTION\_ID\_NOT\_FOUND

- EC2:INVALID\_DHCP\_OPTIONS\_ID\_MALFORMED

- EC2:INVALID\_DHCP\_OPTIONS\_ID\_NOT\_FOUND

- EC2:INVALID\_EXPORT\_TASK\_ID\_NOT\_FOUND

- EC2:INVALID\_FILTER

- EC2:INVALID\_FLOW\_LOG\_ID\_NOT\_FOUND

- EC2:INVALID\_FORMAT

- EC2:INVALID\_FPGA\_IMAGE\_ID\_MALFORMED

- EC2:INVALID\_FPGA\_IMAGE\_ID\_NOT\_FOUND

- EC2:INVALID\_GATEWAY\_ID\_NOT\_FOUND

- EC2:INVALID\_GROUP\_DUPLICATE

- EC2:INVALID\_GROUP\_ID\_MALFORMED

- EC2:INVALID\_GROUP\_IN\_USE

- EC2:INVALID\_GROUP\_NOT\_FOUND

- EC2:INVALID\_GROUP\_RESERVED

- EC2:INVALID\_HOST\_CONFIGURATION

- EC2:INVALID\_HOST\_ID

- EC2:INVALID\_HOST\_ID\_MALFORMED

- EC2:INVALID\_HOST\_ID\_NOT\_FOUND

- EC2:INVALID\_HOST\_RESERVATION\_ID\_MALFORMED

- EC2:INVALID\_HOST\_RESERVATION\_OFFERING\_ID\_MALFORMED

- EC2:INVALID\_HOST\_STATE

- EC2:INVALID\_ID

- EC2:INVALID\_INPUT

- EC2:INVALID\_INSTANCE\_ATTRIBUTE\_VALUE

- EC2:INVALID\_INSTANCE\_FAMILY

- EC2:INVALID\_INSTANCE\_ID

- EC2:INVALID\_INSTANCE\_ID\_MALFORMED

- EC2:INVALID\_INSTANCE\_ID\_NOT\_FOUND

- EC2:INVALID\_INSTANCE\_ID\_NOT\_LINKABLE

- EC2:INVALID\_INSTANCE\_STATE

- EC2:INVALID\_INSTANCE\_TYPE

- EC2:INVALID\_INTERFACE\_IP\_ADDRESS\_LIMIT\_EXCEEDED

- EC2:INVALID\_INTERNET\_GATEWAY\_ID\_MALFORMED

- EC2:INVALID\_INTERNET\_GATEWAY\_ID\_NOT\_FOUND

- EC2:INVALID\_IP\_ADDRESS\_IN\_USE

- EC2:INVALID\_KEY\_FORMAT

- EC2:INVALID\_KEY\_PAIR\_DUPLICATE

- EC2:INVALID\_KEY\_PAIR\_FORMAT

- EC2:INVALID\_KEY\_PAIR\_NOT\_FOUND

- EC2:INVALID\_MANIFEST

- EC2:INVALID\_MAX\_RESULTS

- EC2:INVALID\_NAT\_GATEWAY\_ID\_NOT\_FOUND

- EC2:INVALID\_NETWORK\_ACL\_ENTRY\_NOT\_FOUND

- EC2:INVALID\_NETWORK\_ACL\_ID\_MALFORMED

- EC2:INVALID\_NETWORK\_ACL\_ID\_NOT\_FOUND

- EC2:INVALID\_NETWORK\_INTERFACE\_ATTACHMENT\_ID\_MALFORMED

- EC2:INVALID\_NETWORK\_INTERFACE\_ID\_MALFORMED

- EC2:INVALID\_NETWORK\_INTERFACE\_ID\_NOT\_FOUND

- EC2:INVALID\_NETWORK\_INTERFACE\_IN\_USE

- EC2:INVALID\_NEXT\_TOKEN

- EC2:INVALID\_OPTION\_CONFLICT

- EC2:INVALID\_PAGINATION\_TOKEN

- EC2:INVALID\_PARAMETER

- EC2:INVALID\_PARAMETER\_COMBINATION

- EC2:INVALID\_PARAMETER\_VALUE

- EC2:INVALID\_PERMISSION\_DUPLICATE

- EC2:INVALID\_PERMISSION\_MALFORMED

- EC2:INVALID\_PERMISSION\_NOT\_FOUND

- EC2:INVALID\_PLACEMENT\_GROUP\_DUPLICATE

- EC2:INVALID\_PLACEMENT\_GROUP\_IN\_USE

- EC2:INVALID\_PLACEMENT\_GROUP\_UNKNOWN

- EC2:INVALID\_POLICY\_DOCUMENT

- EC2:INVALID\_PREFIX\_LIST\_ID\_MALFORMED

- EC2:INVALID\_PREFIX\_LIST\_ID\_NOT\_FOUND

- EC2:INVALID\_PRODUCT\_INFO

- EC2:INVALID\_PURCHASE\_TOKEN\_EXPIRED

- EC2:INVALID\_PURCHASE\_TOKEN\_MALFORMED

- EC2:INVALID\_QUANTITY

- EC2:INVALID\_QUERY\_PARAMETER

- EC2:INVALID\_REGION

- EC2:INVALID\_REQUEST

- EC2:INVALID\_RESERVATION\_ID\_MALFORMED

- EC2:INVALID\_RESERVATION\_ID\_NOT\_FOUND

- EC2:INVALID\_RESERVED\_INSTANCES\_ID

- EC2:INVALID\_RESERVED\_INSTANCES\_OFFERING\_ID

- EC2:INVALID\_RESOURCE\_TYPE\_UNKNOWN

- EC2:INVALID\_ROUTE\_INVALID\_STATE

- EC2:INVALID\_ROUTE\_MALFORMED

- EC2:INVALID\_ROUTE\_NOT\_FOUND

- EC2:INVALID\_ROUTE\_TABLE\_ID\_MALFORMED

- EC2:INVALID\_ROUTE\_TABLE\_ID\_NOT\_FOUND

- EC2:INVALID\_SCHEDULED\_INSTANCE

- EC2:INVALID\_SECURITY\_GROUP\_ID\_NOT\_FOUND

- EC2:INVALID\_SECURITY\_REQUEST\_HAS\_EXPIRED

- EC2:INVALID\_SERVICE\_NAME

- EC2:INVALID\_SNAPSHOT\_ID\_MALFORMED

- EC2:INVALID\_SNAPSHOT\_IN\_USE

- EC2:INVALID\_SNAPSHOT\_NOT\_FOUND

- EC2:INVALID\_SPOT\_DATAFEED\_NOT\_FOUND

- EC2:INVALID\_SPOT\_FLEET\_REQUEST\_CONFIG

- EC2:INVALID\_SPOT\_FLEET\_REQUEST\_ID\_MALFORMED

- EC2:INVALID\_SPOT\_FLEET\_REQUEST\_ID\_NOT\_FOUND

- EC2:INVALID\_SPOT\_INSTANCE\_REQUEST\_ID\_MALFORMED

- EC2:INVALID\_SPOT\_INSTANCE\_REQUEST\_ID\_NOT\_FOUND

- EC2:INVALID\_STATE

- EC2:INVALID\_STATE\_TRANSITION

- EC2:INVALID\_SUBNET

- EC2:INVALID\_SUBNET\_CONFLICT

- EC2:INVALID\_SUBNET\_ID\_NOT\_FOUND

- EC2:INVALID\_SUBNET\_RANGE

- EC2:INVALID\_TARGET\_ARN\_UNKNOWN

- EC2:INVALID\_TENANCY

- EC2:INVALID\_TIME

- EC2:INVALID\_USER\_ID\_MALFORMED

- EC2:INVALID\_VOLUME\_ID\_DUPLICATE

- EC2:INVALID\_VOLUME\_ID\_MALFORMED

- EC2:INVALID\_VOLUME\_ID\_ZONE\_MISMATCH

- EC2:INVALID\_VOLUME\_NOT\_FOUND

- EC2:INVALID\_VOLUME\_ZONE\_MISMATCH

- EC2:INVALID\_VPC\_ENDPOINT\_ID\_MALFORMED

- EC2:INVALID\_VPC\_ENDPOINT\_ID\_NOT\_FOUND

- EC2:INVALID\_VPC\_ID\_MALFORMED

- EC2:INVALID\_VPC\_ID\_NOT\_FOUND

- EC2:INVALID\_VPC\_PEERING\_CONNECTION\_ID\_MALFORMED

- EC2:INVALID\_VPC\_PEERING\_CONNECTION\_ID\_NOT\_FOUND

- EC2:INVALID\_VPC\_PEERING\_CONNECTION\_STATE\_DNS\_HOSTNAMES\_DISABLED

- EC2:INVALID\_VPC\_RANGE

- EC2:INVALID\_VPC\_STATE

- EC2:INVALID\_VPN\_CONNECTION\_ID

- EC2:INVALID\_VPN\_CONNECTION\_ID\_NOT\_FOUND

- EC2:INVALID\_VPN\_CONNECTION\_INVALID\_STATE

- EC2:INVALID\_VPN\_CONNECTION\_INVALID\_TYPE

- EC2:INVALID\_VPN\_GATEWAY\_ATTACHMENT\_NOT\_FOUND

- EC2:INVALID\_VPN\_GATEWAY\_ID\_NOT\_FOUND

- EC2:INVALID\_VPN\_GATEWAY\_STATE

- EC2:INVALID\_ZONE\_NOT\_FOUND

- EC2:KEY\_PAIR\_LIMIT\_EXCEEDED

- EC2:LEGACY\_SECURITY\_GROUP

- EC2:LIMIT\_PRICE\_EXCEEDED

- EC2:MALFORMED\_QUERY\_STRING

- EC2:MAX\_IOPS\_LIMIT\_EXCEEDED

- EC2:MAX\_SCHEDULED\_INSTANCE\_CAPACITY\_EXCEEDED

- EC2:MAX\_SPOT\_FLEET\_REQUEST\_COUNT\_EXCEEDED

- EC2:MAX\_SPOT\_INSTANCE\_COUNT\_EXCEEDED

- EC2:MISSING\_ACTION

- EC2:MISSING\_AUTHENTICATION\_TOKEN

- EC2:MISSING\_INPUT

- EC2:MISSING\_PARAMETER

- EC2:NAT\_GATEWAY\_LIMIT\_EXCEEDED

- EC2:NAT\_GATEWAY\_MALFORMED

- EC2:NAT\_GATEWAY\_NOT\_FOUND

- EC2:NETWORK\_ACL\_ENTRY\_ALREADY\_EXISTS

- EC2:NETWORK\_ACL\_ENTRY\_LIMIT\_EXCEEDED

- EC2:NETWORK\_ACL\_LIMIT\_EXCEEDED

- EC2:NETWORK\_INTERFACE\_LIMIT\_EXCEEDED

- EC2:NO\_SUCH\_VERSION

- EC2:NON\_EBS\_INSTANCE

- EC2:NOT\_EXPORTABLE

- EC2:OPERATION\_NOT\_PERMITTED

- EC2:OPT\_IN\_REQUIRED

- EC2:OUTSTANDING\_VPC\_PEERING\_CONNECTION\_LIMIT\_EXCEEDED

- EC2:PENDING\_SNAPSHOT\_LIMIT\_EXCEEDED

- EC2:PENDING\_VERIFICATION

- EC2:PENDING\_VPC\_PEERING\_CONNECTION\_LIMIT\_EXCEEDED

- EC2:PLACEMENT\_GROUP\_LIMIT\_EXCEEDED

- EC2:PRIVATE\_IP\_ADDRESS\_LIMIT\_EXCEEDED

- EC2:REQUEST\_EXPIRED

- EC2:REQUEST\_LIMIT\_EXCEEDED

- EC2:REQUEST\_RESOURCE\_COUNT\_EXCEEDED

- EC2:RESERVED\_INSTANCES\_COUNT\_EXCEEDED

- EC2:RESERVED\_INSTANCES\_LIMIT\_EXCEEDED

- EC2:RESERVED\_INSTANCES\_UNAVAILABLE

- EC2:RESOURCE\_ALREADY\_ASSIGNED

- EC2:RESOURCE\_ALREADY\_ASSOCIATED

- EC2:RESOURCE\_COUNT\_EXCEEDED

- EC2:RESOURCE\_COUNT\_LIMIT\_EXCEEDED

- EC2:RESOURCE\_LIMIT\_EXCEEDED

- EC2:RETRY\_EXHAUSTED

- EC2:ROUTE\_ALREADY\_EXISTS

- EC2:ROUTE\_LIMIT\_EXCEEDED

- EC2:ROUTE\_TABLE\_LIMIT\_EXCEEDED

- EC2:RULES\_PER\_SECURITY\_GROUP\_LIMIT\_EXCEEDED

- EC2:SCHEDULED\_INSTANCE\_LIMIT\_EXCEEDED

- EC2:SCHEDULED\_INSTANCE\_PARAMETER\_MISMATCH

- EC2:SCHEDULED\_INSTANCE\_SLOT\_NOT\_OPEN

- EC2:SCHEDULED\_INSTANCE\_SLOT\_UNAVAILABLE

- EC2:SDK\_CLIENT\_EXCEPTION

- EC2:SECURITY\_GROUP\_LIMIT\_EXCEEDED

- EC2:SECURITY\_GROUPS\_PER\_INSTANCE\_LIMIT\_EXCEEDED

- EC2:SECURITY\_GROUPS\_PER\_INTERFACE\_LIMIT\_EXCEEDED

- EC2:SERVICE\_UNAVAILABLE

- EC2:SIGNATURE\_DOES\_NOT\_MATCH

- EC2:SNAPSHOT\_COPY\_UNSUPPORTED\_INTER\_REGION

- EC2:SNAPSHOT\_CREATION\_PER\_VOLUME\_RATE\_EXCEEDED

- EC2:SNAPSHOT\_LIMIT\_EXCEEDED

- EC2:SUBNET\_LIMIT\_EXCEEDED

- EC2:TAG\_LIMIT\_EXCEEDED

- EC2:UNAUTHORIZED\_OPERATION

- EC2:UNAVAILABLE

- EC2:UNAVAILABLE\_HOST\_REQUIREMENTS

- EC2:UNKNOWN

- EC2:UNKNOWN\_PARAMETER

- EC2:UNKNOWN\_PRINCIPAL\_TYPE\_UNSUPPORTED

- EC2:UNKNOWN\_VOLUME\_TYPE

- EC2:UNSUPPORTED

- EC2:UNSUPPORTED\_HOST\_CONFIGURATION

- EC2:UNSUPPORTED\_INSTANCE\_ATTRIBUTE

- EC2:UNSUPPORTED\_INSTANCE\_TYPE\_ON\_HOST

- EC2:UNSUPPORTED\_OPERATION

- EC2:UNSUPPORTED\_PROTOCOL

- EC2:UNSUPPORTED\_TENANCY

- EC2:VALIDATION\_ERROR

- EC2:VOLUME\_IN\_USE

- EC2:VOLUME\_IOPS\_LIMIT

- EC2:VOLUME\_LIMIT\_EXCEEDED

- EC2:VOLUME\_TYPE\_NOT\_AVAILABLE\_IN\_ZONE

- EC2:VPC\_CIDR\_CONFLICT

- EC2:VPC\_ENDPOINT\_LIMIT\_EXCEEDED

- EC2:VPC\_ID\_NOT\_SPECIFIED

- EC2:VPC\_LIMIT\_EXCEEDED

- EC2:VPC\_PEERING\_CONNECTION\_ALREADY\_EXISTS

- EC2:VPC\_PEERING\_CONNECTIONS\_PER\_VPC\_LIMIT\_EXCEEDED

- EC2:VPC\_RESOURCE\_NOT\_SPECIFIED

- EC2:VPN\_CONNECTION\_LIMIT\_EXCEEDED

- EC2:VPN\_GATEWAY\_ATTACHMENT\_LIMIT\_EXCEEDED

- EC2:VPN\_GATEWAY\_LIMIT\_EXCEEDED

- EC2:ZONES\_MISMATCHED

## Exception Throw List - 2

- EC2:ACCESS\_DENIED

- EC2:ACTIVE\_VPC\_PEERING\_CONNECTION\_PER\_VPC\_LIMIT\_EXCEEDED

- EC2:ADDRESS\_LIMIT\_EXCEEDED

- EC2:ASN\_CONFLICT

- EC2:ATTACHMENT\_LIMIT\_EXCEEDED

- EC2:AUTH\_FAILURE

- EC2:BLOCKED

- EC2:BOOT\_FOR\_VOLUME\_TYPE\_UNSUPPORTED

- EC2:BUNDLING\_IN\_PROGRESS

- EC2:CANNOT\_DELETE

- EC2:CIDR\_CONFLICT

- EC2:CONCURRENT\_SNAPSHOT\_LIMIT\_EXCEEDED

- EC2:CONCURRENT\_TAG\_ACCESS

- EC2:CUSTOMER\_GATEWAY\_LIMIT\_EXCEEDED

- EC2:CUSTOMER\_KEY\_HAS\_BEEN\_REVOKED

- EC2:DEFAULT\_VPC\_ALREADY\_EXISTS

- EC2:DELETE\_CONVERSION\_TASK\_ERROR

- EC2:DEPENDENCY\_VIOLATION

- EC2:DISALLOWED\_FOR\_DEDICATED\_TENANCY\_NETWORK

- EC2:DISK\_IMAGE\_SIZE\_TOO\_LARGE

- EC2:DRY\_RUN\_OPERATION

- EC2:EIP\_MIGRATED\_TO\_VPC

- EC2:ENCRYPTED\_VOLUMES\_NOT\_SUPPORTED

- EC2:FILTER\_LIMIT\_EXCEEDED

- EC2:FLEET\_NOT\_IN\_MODIFIABLE\_STATE

- EC2:FLOW\_LOG\_ALREADY\_EXISTS

- EC2:FLOW\_LOGS\_LIMIT\_EXCEEDED

- EC2:GATEWAY\_NOT\_ATTACHED

- EC2:HOST\_ALREADY\_COVERED\_BY\_RESERVATION

- EC2:HOST\_LIMIT\_EXCEEDED

- EC2:IDEMPOTENT\_INSTANCE\_TERMINATED

- EC2:IDEMPOTENT\_PARAMETER\_MISMATCH

- EC2:ILLEGAL\_KEY\_EXCEPTION

- EC2:INACCESSIBLE\_STORAGE\_LOCATION

- EC2:INCOMPATIBLE\_HOST\_REQUIREMENTS

- EC2:INCOMPLETE\_SIGNATURE

- EC2:INCORRECT\_INSTANCE\_STATE

- EC2:INCORRECT\_STATE

- EC2:INSTANCE\_ALREADY\_LINKED

- EC2:INSTANCE\_LIMIT\_EXCEEDED

- EC2:INSUFFICIENT\_ADDRESS\_CAPACITY

- EC2:INSUFFICIENT\_CAPACITY

- EC2:INSUFFICIENT\_CAPACITY\_ON\_HOST

- EC2:INSUFFICIENT\_FREE\_ADDRESSES\_IN\_SUBNET

- EC2:INSUFFICIENT\_HOST\_CAPACITY

- EC2:INSUFFICIENT\_INSTANCE\_CAPACITY

- EC2:INSUFFICIENT\_RESERVED\_INSTANCE\_CAPACITY

- EC2:INSUFFICIENT\_RESERVED\_INSTANCES\_CAPACITY

- EC2:INTERNAL\_ERROR

- EC2:INTERNAL\_FAILURE

- EC2:INTERNET\_GATEWAY\_LIMIT\_EXCEEDED

- EC2:INVALID\_ACTION

- EC2:INVALID\_ADDRESS\_ID\_NOT\_FOUND

- EC2:INVALID\_ADDRESS\_LOCKED

- EC2:INVALID\_ADDRESS\_MALFORMED

- EC2:INVALID\_ADDRESS\_NOT\_FOUND

- EC2:INVALID\_AFFINITY

- EC2:INVALID\_ALLOCATION\_ID\_NOT\_FOUND

- EC2:INVALID\_AMI\_ATTRIBUTE\_ITEM\_VALUE

- EC2:INVALID\_AMI\_NAME\_DUPLICATE

- EC2:INVALID\_AMI\_NAME\_MALFORMED

- EC2:INVALID\_AMIID\_MALFORMED

- EC2:INVALID\_AMIID\_NOT\_FOUND

- EC2:INVALID\_AMIID\_UNAVAILABLE

- EC2:INVALID\_ASSOCIATION\_ID\_NOT\_FOUND

- EC2:INVALID\_ATTACHMENT\_ID\_NOT\_FOUND

- EC2:INVALID\_ATTACHMENT\_NOT\_FOUND

- EC2:INVALID\_AUTO\_PLACEMENT

- EC2:INVALID\_AVAILABILITY\_ZONE

- EC2:INVALID\_BLOCK\_DEVICE\_MAPPING

- EC2:INVALID\_BUNDLE\_ID\_NOT\_FOUND

- EC2:INVALID\_CHARACTER

- EC2:INVALID\_CIDR\_IN\_USE

- EC2:INVALID\_CLIENT\_TOKEN

- EC2:INVALID\_CLIENT\_TOKEN\_ID

- EC2:INVALID\_CONVERSION\_TASK\_ID

- EC2:INVALID\_CONVERSION\_TASK\_ID\_MALFORMED

- EC2:INVALID\_CUSTOMER\_GATEWAY\_DUPLICATE\_IP\_ADDRESS

- EC2:INVALID\_CUSTOMER\_GATEWAY\_ID\_MALFORMED

- EC2:INVALID\_CUSTOMER\_GATEWAY\_ID\_NOT\_FOUND

- EC2:INVALID\_CUSTOMER\_GATEWAY\_STATE

- EC2:INVALID\_DEVICE\_IN\_USE

- EC2:INVALID\_DHCP\_OPTION\_ID\_NOT\_FOUND

- EC2:INVALID\_DHCP\_OPTIONS\_ID\_MALFORMED

- EC2:INVALID\_DHCP\_OPTIONS\_ID\_NOT\_FOUND

- EC2:INVALID\_EXPORT\_TASK\_ID\_NOT\_FOUND

- EC2:INVALID\_FILTER

- EC2:INVALID\_FLOW\_LOG\_ID\_NOT\_FOUND

- EC2:INVALID\_FORMAT

- EC2:INVALID\_FPGA\_IMAGE\_ID\_MALFORMED

- EC2:INVALID\_FPGA\_IMAGE\_ID\_NOT\_FOUND

- EC2:INVALID\_GATEWAY\_ID\_NOT\_FOUND

- EC2:INVALID\_GROUP\_DUPLICATE

- EC2:INVALID\_GROUP\_ID\_MALFORMED

- EC2:INVALID\_GROUP\_IN\_USE

- EC2:INVALID\_GROUP\_NOT\_FOUND

- EC2:INVALID\_GROUP\_RESERVED

- EC2:INVALID\_HOST\_CONFIGURATION

- EC2:INVALID\_HOST\_ID

- EC2:INVALID\_HOST\_ID\_MALFORMED

- EC2:INVALID\_HOST\_ID\_NOT\_FOUND

- EC2:INVALID\_HOST\_RESERVATION\_ID\_MALFORMED

- EC2:INVALID\_HOST\_RESERVATION\_OFFERING\_ID\_MALFORMED

- EC2:INVALID\_HOST\_STATE

- EC2:INVALID\_ID

- EC2:INVALID\_INPUT

- EC2:INVALID\_INSTANCE\_ATTRIBUTE\_VALUE

- EC2:INVALID\_INSTANCE\_FAMILY

- EC2:INVALID\_INSTANCE\_ID

- EC2:INVALID\_INSTANCE\_ID\_MALFORMED

- EC2:INVALID\_INSTANCE\_ID\_NOT\_FOUND

- EC2:INVALID\_INSTANCE\_ID\_NOT\_LINKABLE

- EC2:INVALID\_INSTANCE\_STATE

- EC2:INVALID\_INSTANCE\_TYPE

- EC2:INVALID\_INTERFACE\_IP\_ADDRESS\_LIMIT\_EXCEEDED

- EC2:INVALID\_INTERNET\_GATEWAY\_ID\_MALFORMED

- EC2:INVALID\_INTERNET\_GATEWAY\_ID\_NOT\_FOUND

- EC2:INVALID\_IP\_ADDRESS\_IN\_USE

- EC2:INVALID\_KEY\_FORMAT

- EC2:INVALID\_KEY\_PAIR\_DUPLICATE

- EC2:INVALID\_KEY\_PAIR\_FORMAT

- EC2:INVALID\_KEY\_PAIR\_NOT\_FOUND

- EC2:INVALID\_MANIFEST

- EC2:INVALID\_MAX\_RESULTS

- EC2:INVALID\_NAT\_GATEWAY\_ID\_NOT\_FOUND

- EC2:INVALID\_NETWORK\_ACL\_ENTRY\_NOT\_FOUND

- EC2:INVALID\_NETWORK\_ACL\_ID\_MALFORMED

- EC2:INVALID\_NETWORK\_ACL\_ID\_NOT\_FOUND

- EC2:INVALID\_NETWORK\_INTERFACE\_ATTACHMENT\_ID\_MALFORMED

- EC2:INVALID\_NETWORK\_INTERFACE\_ID\_MALFORMED

- EC2:INVALID\_NETWORK\_INTERFACE\_ID\_NOT\_FOUND

- EC2:INVALID\_NETWORK\_INTERFACE\_IN\_USE

- EC2:INVALID\_NEXT\_TOKEN

- EC2:INVALID\_OPTION\_CONFLICT

- EC2:INVALID\_PAGINATION\_TOKEN

- EC2:INVALID\_PARAMETER

- EC2:INVALID\_PARAMETER\_COMBINATION

- EC2:INVALID\_PARAMETER\_VALUE

- EC2:INVALID\_PERMISSION\_DUPLICATE

- EC2:INVALID\_PERMISSION\_MALFORMED

- EC2:INVALID\_PERMISSION\_NOT\_FOUND

- EC2:INVALID\_PLACEMENT\_GROUP\_DUPLICATE

- EC2:INVALID\_PLACEMENT\_GROUP\_IN\_USE

- EC2:INVALID\_PLACEMENT\_GROUP\_UNKNOWN

- EC2:INVALID\_POLICY\_DOCUMENT

- EC2:INVALID\_PREFIX\_LIST\_ID\_MALFORMED

- EC2:INVALID\_PREFIX\_LIST\_ID\_NOT\_FOUND

- EC2:INVALID\_PRODUCT\_INFO

- EC2:INVALID\_PURCHASE\_TOKEN\_EXPIRED

- EC2:INVALID\_PURCHASE\_TOKEN\_MALFORMED

- EC2:INVALID\_QUANTITY

- EC2:INVALID\_QUERY\_PARAMETER

- EC2:INVALID\_REGION

- EC2:INVALID\_REQUEST

- EC2:INVALID\_RESERVATION\_ID\_MALFORMED

- EC2:INVALID\_RESERVATION\_ID\_NOT\_FOUND

- EC2:INVALID\_RESERVED\_INSTANCES\_ID

- EC2:INVALID\_RESERVED\_INSTANCES\_OFFERING\_ID

- EC2:INVALID\_RESOURCE\_TYPE\_UNKNOWN

- EC2:INVALID\_ROUTE\_INVALID\_STATE

- EC2:INVALID\_ROUTE\_MALFORMED

- EC2:INVALID\_ROUTE\_NOT\_FOUND

- EC2:INVALID\_ROUTE\_TABLE\_ID\_MALFORMED

- EC2:INVALID\_ROUTE\_TABLE\_ID\_NOT\_FOUND

- EC2:INVALID\_SCHEDULED\_INSTANCE

- EC2:INVALID\_SECURITY\_GROUP\_ID\_NOT\_FOUND

- EC2:INVALID\_SECURITY\_REQUEST\_HAS\_EXPIRED

- EC2:INVALID\_SERVICE\_NAME

- EC2:INVALID\_SNAPSHOT\_ID\_MALFORMED

- EC2:INVALID\_SNAPSHOT\_IN\_USE

- EC2:INVALID\_SNAPSHOT\_NOT\_FOUND

- EC2:INVALID\_SPOT\_DATAFEED\_NOT\_FOUND

- EC2:INVALID\_SPOT\_FLEET\_REQUEST\_CONFIG

- EC2:INVALID\_SPOT\_FLEET\_REQUEST\_ID\_MALFORMED

- EC2:INVALID\_SPOT\_FLEET\_REQUEST\_ID\_NOT\_FOUND

- EC2:INVALID\_SPOT\_INSTANCE\_REQUEST\_ID\_MALFORMED

- EC2:INVALID\_SPOT\_INSTANCE\_REQUEST\_ID\_NOT\_FOUND

- EC2:INVALID\_STATE

- EC2:INVALID\_STATE\_TRANSITION

- EC2:INVALID\_SUBNET

- EC2:INVALID\_SUBNET\_CONFLICT

- EC2:INVALID\_SUBNET\_ID\_NOT\_FOUND

- EC2:INVALID\_SUBNET\_RANGE

- EC2:INVALID\_TARGET\_ARN\_UNKNOWN

- EC2:INVALID\_TENANCY

- EC2:INVALID\_TIME

- EC2:INVALID\_USER\_ID\_MALFORMED

- EC2:INVALID\_VOLUME\_ID\_DUPLICATE

- EC2:INVALID\_VOLUME\_ID\_MALFORMED

- EC2:INVALID\_VOLUME\_ID\_ZONE\_MISMATCH

- EC2:INVALID\_VOLUME\_NOT\_FOUND

- EC2:INVALID\_VOLUME\_ZONE\_MISMATCH

- EC2:INVALID\_VPC\_ENDPOINT\_ID\_MALFORMED

- EC2:INVALID\_VPC\_ENDPOINT\_ID\_NOT\_FOUND

- EC2:INVALID\_VPC\_ID\_MALFORMED

- EC2:INVALID\_VPC\_ID\_NOT\_FOUND

- EC2:INVALID\_VPC\_PEERING\_CONNECTION\_ID\_MALFORMED

- EC2:INVALID\_VPC\_PEERING\_CONNECTION\_ID\_NOT\_FOUND

- EC2:INVALID\_VPC\_PEERING\_CONNECTION\_STATE\_DNS\_HOSTNAMES\_DISABLED

- EC2:INVALID\_VPC\_RANGE

- EC2:INVALID\_VPC\_STATE

- EC2:INVALID\_VPN\_CONNECTION\_ID

- EC2:INVALID\_VPN\_CONNECTION\_ID\_NOT\_FOUND

- EC2:INVALID\_VPN\_CONNECTION\_INVALID\_STATE

- EC2:INVALID\_VPN\_CONNECTION\_INVALID\_TYPE

- EC2:INVALID\_VPN\_GATEWAY\_ATTACHMENT\_NOT\_FOUND

- EC2:INVALID\_VPN\_GATEWAY\_ID\_NOT\_FOUND

- EC2:INVALID\_VPN\_GATEWAY\_STATE

- EC2:INVALID\_ZONE\_NOT\_FOUND

- EC2:KEY\_PAIR\_LIMIT\_EXCEEDED

- EC2:LEGACY\_SECURITY\_GROUP

- EC2:LIMIT\_PRICE\_EXCEEDED

- EC2:MALFORMED\_QUERY\_STRING

- EC2:MAX\_IOPS\_LIMIT\_EXCEEDED

- EC2:MAX\_SCHEDULED\_INSTANCE\_CAPACITY\_EXCEEDED

- EC2:MAX\_SPOT\_FLEET\_REQUEST\_COUNT\_EXCEEDED

- EC2:MAX\_SPOT\_INSTANCE\_COUNT\_EXCEEDED

- EC2:MISSING\_ACTION

- EC2:MISSING\_AUTHENTICATION\_TOKEN

- EC2:MISSING\_INPUT

- EC2:MISSING\_PARAMETER

- EC2:NAT\_GATEWAY\_LIMIT\_EXCEEDED

- EC2:NAT\_GATEWAY\_MALFORMED

- EC2:NAT\_GATEWAY\_NOT\_FOUND

- EC2:NETWORK\_ACL\_ENTRY\_ALREADY\_EXISTS

- EC2:NETWORK\_ACL\_ENTRY\_LIMIT\_EXCEEDED

- EC2:NETWORK\_ACL\_LIMIT\_EXCEEDED

- EC2:NETWORK\_INTERFACE\_LIMIT\_EXCEEDED

- EC2:NO\_SUCH\_VERSION

- EC2:NON\_EBS\_INSTANCE

- EC2:NOT\_EXPORTABLE

- EC2:OPERATION\_NOT\_PERMITTED

- EC2:OPT\_IN\_REQUIRED

- EC2:OUTSTANDING\_VPC\_PEERING\_CONNECTION\_LIMIT\_EXCEEDED

- EC2:PENDING\_SNAPSHOT\_LIMIT\_EXCEEDED

- EC2:PENDING\_VERIFICATION

- EC2:PENDING\_VPC\_PEERING\_CONNECTION\_LIMIT\_EXCEEDED

- EC2:PLACEMENT\_GROUP\_LIMIT\_EXCEEDED

- EC2:PRIVATE\_IP\_ADDRESS\_LIMIT\_EXCEEDED

- EC2:REQUEST\_EXPIRED

- EC2:REQUEST\_LIMIT\_EXCEEDED

- EC2:REQUEST\_RESOURCE\_COUNT\_EXCEEDED

- EC2:RESERVED\_INSTANCES\_COUNT\_EXCEEDED

- EC2:RESERVED\_INSTANCES\_LIMIT\_EXCEEDED

- EC2:RESERVED\_INSTANCES\_UNAVAILABLE

- EC2:RESOURCE\_ALREADY\_ASSIGNED

- EC2:RESOURCE\_ALREADY\_ASSOCIATED

- EC2:RESOURCE\_COUNT\_EXCEEDED

- EC2:RESOURCE\_COUNT\_LIMIT\_EXCEEDED

- EC2:RESOURCE\_LIMIT\_EXCEEDED

- EC2:ROUTE\_ALREADY\_EXISTS

- EC2:ROUTE\_LIMIT\_EXCEEDED

- EC2:ROUTE\_TABLE\_LIMIT\_EXCEEDED

- EC2:RULES\_PER\_SECURITY\_GROUP\_LIMIT\_EXCEEDED

- EC2:SCHEDULED\_INSTANCE\_LIMIT\_EXCEEDED

- EC2:SCHEDULED\_INSTANCE\_PARAMETER\_MISMATCH

- EC2:SCHEDULED\_INSTANCE\_SLOT\_NOT\_OPEN

- EC2:SCHEDULED\_INSTANCE\_SLOT\_UNAVAILABLE

- EC2:SDK\_CLIENT\_EXCEPTION

- EC2:SECURITY\_GROUP\_LIMIT\_EXCEEDED

- EC2:SECURITY\_GROUPS\_PER\_INSTANCE\_LIMIT\_EXCEEDED

- EC2:SECURITY\_GROUPS\_PER\_INTERFACE\_LIMIT\_EXCEEDED

- EC2:SERVICE\_UNAVAILABLE

- EC2:SIGNATURE\_DOES\_NOT\_MATCH

- EC2:SNAPSHOT\_COPY\_UNSUPPORTED\_INTER\_REGION

- EC2:SNAPSHOT\_CREATION\_PER\_VOLUME\_RATE\_EXCEEDED

- EC2:SNAPSHOT\_LIMIT\_EXCEEDED

- EC2:SUBNET\_LIMIT\_EXCEEDED

- EC2:TAG\_LIMIT\_EXCEEDED

- EC2:UNAUTHORIZED\_OPERATION

- EC2:UNAVAILABLE

- EC2:UNAVAILABLE\_HOST\_REQUIREMENTS

- EC2:UNKNOWN

- EC2:UNKNOWN\_PARAMETER

- EC2:UNKNOWN\_PRINCIPAL\_TYPE\_UNSUPPORTED

- EC2:UNKNOWN\_VOLUME\_TYPE

- EC2:UNSUPPORTED

- EC2:UNSUPPORTED\_HOST\_CONFIGURATION

- EC2:UNSUPPORTED\_INSTANCE\_ATTRIBUTE

- EC2:UNSUPPORTED\_INSTANCE\_TYPE\_ON\_HOST

- EC2:UNSUPPORTED\_OPERATION

- EC2:UNSUPPORTED\_PROTOCOL

- EC2:UNSUPPORTED\_TENANCY

- EC2:VALIDATION\_ERROR

- EC2:VOLUME\_IN\_USE

- EC2:VOLUME\_IOPS\_LIMIT

- EC2:VOLUME\_LIMIT\_EXCEEDED

- EC2:VOLUME\_TYPE\_NOT\_AVAILABLE\_IN\_ZONE

- EC2:VPC\_CIDR\_CONFLICT

- EC2:VPC\_ENDPOINT\_LIMIT\_EXCEEDED

- EC2:VPC\_ID\_NOT\_SPECIFIED

- EC2:VPC\_LIMIT\_EXCEEDED

- EC2:VPC\_PEERING\_CONNECTION\_ALREADY\_EXISTS

- EC2:VPC\_PEERING\_CONNECTIONS\_PER\_VPC\_LIMIT\_EXCEEDED

- EC2:VPC\_RESOURCE\_NOT\_SPECIFIED

- EC2:VPN\_CONNECTION\_LIMIT\_EXCEEDED

- EC2:VPN\_GATEWAY\_ATTACHMENT\_LIMIT\_EXCEEDED

- EC2:VPN\_GATEWAY\_LIMIT\_EXCEEDED

- EC2:ZONES\_MISMATCHED

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
