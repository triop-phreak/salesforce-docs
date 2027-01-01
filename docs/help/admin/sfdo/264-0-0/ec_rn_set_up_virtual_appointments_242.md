---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd5c06099c80f2701d5c581e0e1d52044fbe9491551aca4449c69bb7a8c148f2
title: Set Up Virtual Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_rn_set_up_virtual_appointments_242.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_rn_set_up_virtual_appointments_242.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d679815a6d6f797761ff58e00b27552cd3ce89cc411a28cb40175bb81cf2857
description: Host appointments from anywhere by setting up virtual calls with Amazon Web Services (AWS) Chime SDK or another video call service. Education Cloud's appointment feature seamlessly integrates with AWS, and lets your users join calls directly from the Salesforce app or the self-service portal. Turn on closed captioning to meet accessibility standards to support all your learners.
products:
  - Education
release: "264"
---
# Set Up Virtual Appointments

Host appointments from anywhere by setting up virtual calls with Amazon Web Services (AWS) Chime SDK or another video call service. Education Cloud's appointment feature seamlessly integrates with AWS, and lets your users join calls directly from the Salesforce app or the self-service portal. Turn on closed captioning to meet accessibility standards to support all your learners.

**Where**: This change applies to Lightning Experience in Performance, Enterprise, Unlimited, and Developer editions where the Education Cloud license is enabled.

**Who**: Only users with the Education Cloud Objects and Components permission set and who meet these requirements can access this feature:

- Have an AWS account dedicated to the Salesforce Virtual Calls Console application workload.
- Can run an AWS CloudFormation template.
- Have access to the AWS Console or AWS Command Line Interface.

**How**:

- Create a connected app on the App Manager page in Setup.
- Deploy AWS services using the AWS Partner Solution.
- Create named credentials for virtual calls on the Name Credentials page in Setup.
- Add a page for virtual calls on your Experience site.
- Configure virtual calls on the Video Call Configuration page in Setup.
- Add the video call component to your app utility bar on the App Manager page in Setup.

See Also:

- [Set Up Virtual Appointments With AWS Chime](https://help.salesforce.com/s/articleview?id=sfdo.ec_set_up_virtual_appt_aws.htm)
- [Amazon Web Service (AWS)](https://aws.amazon.com/solutions/partners/salesforce-industries-virtual-calls/)