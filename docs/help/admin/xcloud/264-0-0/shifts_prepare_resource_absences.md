---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d20a3bc9400a7ac072d0ad5b1e4bbcee104043b2ff94cfc60fc80afd97d3fc91
title: Prepare for Resource Absences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shifts_prepare_resource_absences.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shifts_prepare_resource_absences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a83bda94771d6d1fc1e5d20211965153153122999c647051f057950d934e9a32
description: Before you specify resource absences, set up these features.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Prepare for Resource Absences

Before you specify resource absences, set up these features.

- Assign permission sets.
    
    If you haven't done so already, assign the Shift Scheduling Planner or Workforce Management Planner permission set to users who approve absences. Assign the Shift Scheduling Agent or Workforce Management Worker permission set to users who submit absences.
- Create service resources.
    
    If you haven't done so already, create a service resource for each worker who submits absences.
- Add related lists to objects.
    
    Add the Absences related list to the Service Resources object.
- Let workers access their own service resource records.
    
    If you haven't done so already, create an Apex trigger that allows each worker to view their own service resource record. This action lets the worker access Resource Absences related lists where they can submit a new time-off request.
- (Optional) If you require manual approval, add the Status field to resource absences.
    
    Some companies have unlimited PTO where absences are submitted to advise management. Other companies require managerial approval for an absence.
- (Optional) Set up a Salesforce approval process for resource absences.
    
    If you use Salesforce Go for setup, activate the provided standard approval process. Otherwise, create a custom approval process to alert managers or dispatchers when a new absence is submitted.