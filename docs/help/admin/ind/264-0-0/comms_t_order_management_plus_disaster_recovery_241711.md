---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a5b845e7c0d78aa31674542070f17ece1701eb6e30adf3cfdd1094f47a61770
title: Order Management Plus Disaster Recovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_order_management_plus_disaster_recovery_241711.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_plus_disaster_recovery_241711.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f62532d521a04ed89f47b9fa1016904e65380992f647bc0583cb6b7ec4e67f35
description: This topic provides an overview of the Disaster Recovery procedures as implemented for Order Management Plus, which runs on Amazon Web Services (AWS).
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Order Management Plus Disaster Recovery

This topic provides an overview of the Disaster Recovery procedures as implemented for Order Management Plus, which runs on Amazon Web Services (AWS).

This plan describes disaster recovery mechanisms that Salesforce employs in production environments in order to deal with various types of disasters that may occur.

## Definition of Disaster Recovery

Disaster recovery (DR) involves a set of policies, tools and procedures that enable the recovery or continuation of Order Management Plus following a natural or human-induced disaster. Disaster recovery focuses on the IT or technology systems supporting Order Management Plus, as opposed to business continuity, which involves keeping all essential aspects of a business functioning despite significant disruptive events.

Disasters can be classified into two broad categories:

- The first category is natural disasters such as floods, hurricanes, tornadoes or earthquakes.
- The second category is man-made disasters, such as hazardous material spills, infrastructure failure, bio-terrorism, and disastrous IT bugs or failed change implementations.

## Recovery Time Objective (RTO) and Recovery Point Objective (RPO)

Recovery time objective (RTO) is the time it takes after a disruption to restore Order Management to its normal operating level. For example, if a disaster occurs at 12:00 PM and the RTO is eight hours, the DR process should restore the business process to the acceptable service level by 8:00 PM.

Recovery point objective is the acceptable amount of data loss measured in time. For example, if a disaster occurs at 12:00 PM and the RPO is one hour, the system should recover all data that was in the system before 11:00 AM Data loss will span only one hour, between 11:00 AM and 12:00 PM.

## Data Backup and Restore Procedures

Vlocity uses Amazon S3 services to perform all backups for Order Management Plus. Backup and restore procedures are periodically tested in Vlocity Test environments to ensure that they are reliable. The frequency of backups and number of backups retained is determined by the Vlocity Operations team based on the Recovery Point Objective that has been agreed upon. All data that is backed up is fully encrypted in the same way in which the source data is encrypted.

## Order Management Plus Availability Architecture

Order Management Plus uses many of the best-in-class services provided by Amazon Web Services to achieve high availability. Elastic Load Balancers are used to detect problems with an availability zone and distribute traffic to another zone if necessary. Order Management Plus production environments employ three availability zones as shown in the following diagram.

**Availability Architecture**

![Availability architecture diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_availability_architecture.png)

If the active availability zone goes down, the Elastic Load Balancer begin to distribute traffic to one of the other availability zones. Order Management remains fully operational, with the possibility of reduced throughput, as long as one availability zone remains available.

Order Management Plus relies on a master database and a hot standby database. All data written into the master database is automatically synchronized to the standby database so that if the master fails, a transition to the standby instance occurs more seamlessly.

Per compliance requirements, Vlocity does not employ multiple AWS Regions in our availability architecture because this means that copies of the data would be taken outside the designated customer region. For European customers, this would violate GDPR regulations.

.

- **[Restoring Lost Data](https://help.salesforce.com/s/articleView?id=ind.comms_t_restoring_lost_data_241744.htm&release=264.0.0&type=5)**  
    As an Order Management Plus administrator, you can continuously back up PSQL and successfully restore the system from a previous backup. This will minimize the impact of data loss on a customer’s business.
- **[OM Plus: Corrupt Data](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_pluscorrupt_data_241756.htm&release=264.0.0&type=5)**  
    Corrupt data can often be restored. Before doing so, it's helpful have an understanding of the data stores in the system.
- **[Restore Corrupt Data](https://help.salesforce.com/s/articleView?id=ind.comms_t_restore_corrupt_data_241933.htm&release=264.0.0&type=5)**  
    Using PIT, a "point-in-time" restore capability provided by AWS, you can restore your database to a state ranging from the last database snapshot to a few minutes before the current time.
- **[Backup and Restore Operations](https://help.salesforce.com/s/articleView?id=ind.comms_t_backup_and_restore_operations_242006.htm&release=264.0.0&type=5)**  
    This topic refers only to Order Management Plus: The conditions and events listed on this page occur during the backup and restore operation.