---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c76c8b8c4730bdf51ac82d5f81c3fd8c825c80718006593c3005e81d536d54b
title: Incident Management Permissions for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_inc_assign_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_inc_assign_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56fe0efa2bc2caae37e7824ed1b62cfdfd7010f6575b13bf206f93091cc7fe2c
description: Assign permission sets or permission set groups to manage incidents, propose major incidents, and handle associations with change requests, problems, and releases.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Incident Management Permissions for IT Services

Assign permission sets or permission set groups to manage incidents, propose major incidents, and handle associations with change requests, problems, and releases.

You can assign permissions as either permission sets or permission set groups:

  
| Option | What it Provides | How to Assign |
| --- | --- | --- |
| Permission sets | Access to specific objects, fields, and features. | Add permission sets to users individually, based on their role. |
| Permission set groups | A bundled set of related permission sets aligned to a role. | Assign a permission set group to the user for role-based access. |

## Permission Sets

These permission sets are available for Incident Management.

 
| Permission Set | Description |
| --- | --- |
| Incident Manager | Performs actions on incidents and major incident candidates. |
| Incident Fulfiller | Analyzes incidents and proposes a major incident candidate. |
| Major Incident Manager | Performs actions on incidents, major incident candidates, and problems. |
| IT Service Incident and Change Request Associator | Gives users access to add or remove incidents and change association records for IT services. |
| IT Service Incident and Problem Associator | Gives users access to add or remove incidents and problem association records for IT services. |
| IT Service Incident and Release Associator | Gives users access to add or remove incidents and release association records for IT services. |
| IT Service Major Incident Proposer | Gives users access to propose major incidents for IT services. |
| IT Service Incident Associations Resolver | Gives users access to resolve incident association records for IT services. |
| IT Service Release Associations Viewer | Gives users access to view release association records for IT services. |
| IT Service Incident and Release Associator | Gives users access to add or remove incidents and release association records for IT services. |
| IT Service Change Request Associations Resolver | Gives users access to resolve change association records for IT services. |

## Permission Set Groups

To simplify role-based access, use these predefined permission set groups.

 
| Permission Set Group | Description |
| --- | --- |
| IncidentManagerPSG | Combines permission sets that managers can use to perform actions on incidents, resolve associations, propose major incidents, and manage associations with problems, changes, and releases. |
| IncidentFulfillerPSG | Combines permission sets that fulfillers can use to analyze incidents, propose major incident candidates, and manage incident associations with problems, changes, and releases. |
| MajorIncidentManagerPSG | Combines permission sets that major incident managers can use to perform actions on incidents, promote and manage major incidents, resolve and reopen problems, manage incident and problem associations with change requests and releases, and view association records for IT services. |