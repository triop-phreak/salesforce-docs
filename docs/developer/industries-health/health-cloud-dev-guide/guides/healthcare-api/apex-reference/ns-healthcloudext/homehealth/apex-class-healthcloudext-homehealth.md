---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a38fe894b5d4fdf53e937f3a2d86ef4dfe8f325dcead7a5cc96951978945936e
title: HomeHealth
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/homehealth/apex-class-healthcloudext-homehealth.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-healthcloudext-homehealth.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92d5fa139d26478036db08c987ef27091f2008b991a64a7c4e39eadca74c0e15
products:
  - Health
---

# HomeHealth

Contains Apex implementation for Manual Scheduling for healthcare appointments.

## Namespace

[healthcloudext](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

-   **[GroupVisitAddress Class](https://developer.salesforce.com/docs/apex-reference/ns-healthcloudext/homehealth/apex-healthcloudext-group-visit-address.md#groupvisitaddress-class)**  


    Represents the details of the group visit address.

-   **[HomeVisitDetails Class](https://developer.salesforce.com/docs/apex-reference/ns-healthcloudext/homehealth/apex-healthcloudext-home-visit-details.md#homevisitdetails-class)**  


    Represents the details of the home visit requests. Once the scheduler approves the visit requests submitted by the patient or the quote requests submitted by the care coordinator, use this Apex class to retrieve the home visit details.

-   **[HomeVisitPatientBenefitDetails Class](https://developer.salesforce.com/docs/apex-reference/ns-healthcloudext/homehealth/apex-healthcloudext-home-visit-patient-benefit-details.md#homevisitpatientbenefitdetails-class)**  


    Represents the home visit details for storing benefit related data. This class is used in the Additional Benefits flow in Budget screen and Agent benefit review flow in Agentforce.

-   **[HomeVisitPatientQuoteDetails Class](https://developer.salesforce.com/docs/apex-reference/ns-healthcloudext/homehealth/apex-healthcloudext-home-visit-patient-quote-details.md#homevisitpatientquotedetails-class)**  


    Represents the home visit details for storing quote related data. This class is used in the Additional Quotes flow in Budget screen and Agent Quote review flow in Agentforce.

-   **[ResourceDetails Class](https://developer.salesforce.com/docs/apex-reference/ns-healthcloudext/homehealth/apex-healthcloudext-homehealth-resourcedetails.md#resourcedetails-class)**  


    Represents the home visit details for manual scheduling of appointments. Once the scheduler has selected the recommended resources along with the time slot, it will schedule the appointment using this Apex class.

-   **[PricingAttribute Class](https://developer.salesforce.com/docs/apex-reference/ns-healthcloudext/pricingattribute/apex-class-healthcloudext-pricingattribute.md#pricingattribute-class)**  


    Represents the attribute key, attribute value, and a boolean indicating if the attribute is a picklist type for a product.

-   **[ProductPricingAttributeDetails Class](https://developer.salesforce.com/docs/apex-reference/ns-healthcloudext/productpricingattributedetails/apex-class-healthcloudext-productpricingattributedetails.md#productpricingattributedetails-class)**  


    Represents details about a product's pricing attributes and their associated quantities.

-   **[RecurringVisitSchedulingInput Class](https://developer.salesforce.com/docs/apex-reference/ns-healthcloudext/recurringvisitschedulinginput/apex-class-healthcloudext-recurringvisitschedulinginput.md#recurringvisitschedulinginput-class)**  


    Contains the input for scheduling recurring home visits, including the default address, work type configurations, recurrence series, resource assignment setting, and time zone.

-   **[VisitAddress Class](https://developer.salesforce.com/docs/apex-reference/ns-healthcloudext/visitaddress/apex-class-healthcloudext-visitaddress.md#visitaddress-class)**  


    Represents an address for recurring home visits.

-   **[VisitRecurrenceDetails Class](https://developer.salesforce.com/docs/apex-reference/ns-healthcloudext/visitrecurrencedetails/apex-class-healthcloudext-visitrecurrencedetails.md#visitrecurrencedetails-class)**  


    Represents one recurring series for home visits. Each series defines a recurrence pattern and can override request-level defaults.

-   **[VisitTimeSlot Class](https://developer.salesforce.com/docs/apex-reference/ns-healthcloudext/visittimeslot/apex-class-healthcloudext-visittimeslot.md#visittimeslot-class)**  


    Represents a time slot within a day for recurring home visits.

-   **[VisitWorkType Class](https://developer.salesforce.com/docs/apex-reference/ns-healthcloudext/visitworktype/apex-class-healthcloudext-visitworktype.md#visitworktype-class)**  


    Represents a work type configuration for recurring home visits.


