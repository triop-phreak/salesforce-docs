---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ce59564c80b77ad2f4f98c09232e965bd635ec8c7e908f6af4d2878894d7750
title: New and Changed Objects in Agentforce Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_new_and_changed_objects_in_education.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_new_and_changed_objects_in_education.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ddaa46831ebeec22fa0380c7e5ece26012334723411bfe7aa37eb97c3815c2e
description: Do more with the new and updated Education objects.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Objects in Agentforce Education

Do more with the new and updated Education objects.

Represents a review request raised for learning equivalency

Use the new AcademicReviewRequest object. Includes a polymorphic lookup, which currently supports only LearningEquivalency.

Represents a junction between academic review request and the related items

Use the new AcademicRvwRequestItem object. Includes a polymorphic lookup, which currently supports only CourseCreditTransferAppln.

Represents a formal, renewable agreement that defines and governs an institution’s relationship with an external organization, including the scope, duration, and expected outcomes of corporate, research, and workforce partnerships

Use the new PartnershipAgreement object.

Represents an individual's verified placement or participation delivered through a Partnership Agreement, linked to a specific program, and partner organization, including on-campus, research, internship, and employment experiences

Use the new PartnershipPersonPlacement object.

Represents a person’s contextual relationship of gratitude with an institution, capturing the originating program or experience, attribution context, consent status, and engagement or solicitation constraints

Use the new GratefulPersonInvl object.

Specifies whether seats are available in a course offering or on its waitlist for an eligible student

Use the new AvailabilityStatus field on the CourseOffering object.

Specifies the Grateful Person Involvement type of constituent role

Use the new Grateful Person Involvement picklist value on the RoleType field on the ConstituentRole object.