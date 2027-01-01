---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffaeff37f105d269ca244d3123091e9499e8e5d5900b0f3f7b57aad5dd16628e
title: Import Your School's Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_data_import_school.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_data_import_school.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a37e5d7ecca17b7adcb0a0e60e4a9ad5da1aa369bf3bc760d7f8af596e094385
description: Create data to represent your educational institution in Student Success Hub.
products:
  - Nonprofit
  - Education
release: "264"
---
# Import Your School's Data

Create data to represent your educational institution in Student Success Hub.

Student Success Hub is designed to give your support staff a rich, complete view of their students. It can draw student information from any object related to the Contact or Case object, such as Program Enrollment or Attendance Event, to highlight essential data about a student that is tracked in EDA or K-12 Architecture Kit.

![The Student Snapshot shows Case and Contact data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_student_snapshot_k12.png)

Typically, you're integrating data from your Student Information System or other external systems using common data integration tools such as Salesforce APIs or Lightning Connect. However you choose to import your data records into EDA or K-12 Architecture Kit, we recommend including—at a minimum—data about your school, institution, or district's organizational structure, including current personnel and course and term information. (You'll import support staff and student data after importing and configuring your institution's data).

We recommend this sequence for importing this first level of data into EDA or K-12 Architecture Kit.

1. Create these Account records.
    
    - K-12 orgs
        
        - An Educational Institution account for the top-level entity representing your district.
        - Educational Institution accounts for the schools that your students are affiliated with.
        - Academic Department accounts for the programs that your students are affiliated with.
    
    - Higher ed orgs
        
        - An Educational Institution account for the top-level entity representing your institution, such as the entire university.
        - University Department accounts for the departments or schools that your students are affiliated with.
        - Academic Program accounts for the programs that your students are affiliated with. For the Parent Account field, specify an appropriate university department.
2. Create Term records for relevant academic terms.
3. Create Course records for students' courses.
4. Create Course Offering records for students' courses.
5. If you're setting up Pathways, create Program Plan and Plan Requirement records for programs and certifications. Make sure to first review [Create Your School's Data for Pathways](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_pathways_data.htm&release=264.0.0&type=5 "Create Course, Term, Program Plan, and Plan Requirements data for Pathways to use.").

For data import details, see [Recommended Data Import Sequence for EDA](https://help.salesforce.com/s/articleview?id=sfdo.eda_data-import-sequence.htm) in the EDA documentation or [Develop Your Own Approach to Modeling Your School](https://help.salesforce.com/s/articleview?id=sfdo.k12_develop_approach.htm) in the K-12 Architecture Kit documentation.

See Also:

- [Student Success Hub Objects and Fields](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_learn_data_dictionary.htm&release=264.0.0&type=5 "Access documents with descriptions of the objects and fields used by Student Success Hub.")