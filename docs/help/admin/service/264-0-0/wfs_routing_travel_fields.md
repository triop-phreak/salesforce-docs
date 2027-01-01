---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c69586374ab7e3a6bf2335188f51bc8b357f5b895ae3506eabe7932da390a743
title: Routing Fields and Country Coverage for Workforce Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_routing_travel_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_routing_travel_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e975fac38c443d2902e76f4c022d3d16bb57505fce7d628cec569c265d02fa5
description: Reference the fields that Workforce Scheduling uses to calculate travel time, and check whether point-to-point predictive routing is available in the countries where your service resources work. Routing and travel time calculations are relevant to field appointments only.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Routing Fields and Country Coverage for Workforce Scheduling

Reference the fields that Workforce Scheduling uses to calculate travel time, and check whether point-to-point predictive routing is available in the countries where your service resources work. Routing and travel time calculations are relevant to field appointments only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Location Fields

These fields hold the geocoded coordinates that routing uses to identify the origin and destination of each route segment.

  
| Field Name | Objects | Purpose |
| --- | --- | --- |
| Longitude | Service Appointment, Resource Absence, Service Territory, Service Territory Member | Geocoded longitude of the address. Used in travel calculations for point-to-point predictive routing. |
| Latitude | Service Appointment, Resource Absence, Service Territory, Service Territory Member | Geocoded latitude of the address. Used in travel calculations for point-to-point predictive routing. |

## Travel Time and Distance Fields

These fields hold the calculated travel time and distance for each assigned resource, and can be used for reporting.

  
| Field Name | Object | Purpose |
| --- | --- | --- |
| Estimated Travel Time (Minutes) | Assigned Resource | The travel time calculated in minutes from the previous location to this location. |
| Approximate Travel Time From (Minutes) | Assigned Resource | The travel time calculated in minutes from this location to the next location. |
| Approximate Travel Distance To | Assigned Resource | The distance from the previous location to this location, in kilometers or miles. |
| Approximate Travel Distance From | Assigned Resource | The distance from this location to the next location, in kilometers or miles. |
| Estimated Travel Time To Source | Assigned Resource | The routing method used to calculate travel time from the previous location to this location. |
| Estimated Travel Time From Source | Assigned Resource | The routing method used to calculate travel time from this location to the next location. |

## Navigable Countries

The availability of point-to-point predictive routing in a region depends on the map coverage level for that region. The default travel mode is set to car, using toll roads, and not carrying hazardous materials. Not all navigable countries support the light truck, heavy truck, bicycle, or walking travel modes.

These countries support point-to-point predictive routing.

Algeria, Albania, American Samoa, Andorra, Argentina, Australia, Austria, Azerbaijan, Bahamas, Bahrain, Belarus, Belgium, Bolivia, Bosnia and Herzegovina, Botswana, Brazil, Brunei, Bulgaria, Burkina Faso, Cameroon, Canada, Cayman Islands, Central African Republic, Chad, Chile, Colombia, Congo Republic of the, Costa Rica, Cote d’Ivoire (Ivory Coast), Croatia, Cyprus, Czechia, Denmark, Egypt, Equatorial Guinea, Estonia, Eswatini, Falkland Islands (Islas Malvinas), Finland, France, French Guiana, Gabon, Germany, Gibraltar, Greece, Guadeloupe, Guam, Hong Kong, Hungary, Iceland, India, Indonesia, Iraq, Ireland, Isle of Man, Israel, Italy, Japan, Jordan, Kazakhstan, Kenya, Kosovo, Kuwait, Latvia, Lebanon, Lesotho, Libya, Liechtenstein, Lithuania, Luxembourg, Macau, Malaysia, Malta, Martinique, Mauritania, Mauritius, Mayotte, Mexico, Moldova Republic of, Monaco, Montenegro, Morocco, Mozambique, Namibia, Netherlands, New Zealand, Nigeria, North Macedonia, Norway, Oman, Panama, Paraguay, Peru, Philippines, Poland, Portugal (Azores, Madeira), Puerto Rico, Qatar, Reunion Island, Romania, Russia, Saint Barthélemy, Saint Helena, San Marino, Sao Tome and Principe, Saudi Arabia, Serbia, Singapore, Slovakia, Slovenia, South Africa, Spain, Sweden, Switzerland, Taiwan, Thailand, Tunisia, Türkiye, Ukraine, United Arab Emirates, United Kingdom (UK), Uruguay, USA, Vatican City, Venezuela, Vietnam, Virgin Islands (USA), Zambia, Zimbabwe.

## Low Coverage Countries

Low coverage areas provide minimum map coverage.

These countries are missing routes or traffic information required for accurate point-to-point travel predictions.

Angola, Bangladesh, Cambodia, Dominican Republic, Ethiopia, Faroe Islands, Ghana, Guatemala, Guernsey, Jersey, Malawi, Myanmar, Norfolk Island, Senegal, Seychelles, Sri Lanka, Svalbard and Jan Mayen Islands, Tanzania United Republic of, Uganda, West Bank territory (and Gaza), Western Sahara.

#### See Also

- [Configure Routing and Travel for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_routing_travel_config.htm&release=264.0.0&type=5 "Workforce Scheduling routing calculates travel times to determine the best route for mobile workers traveling to field appointments. This way, your team can work efficiently and maintain service levels. Accurate routing is essential for optimal scheduling because it provides more accurate travel time predictions so that mobile workers can complete more jobs in less time. This improved accuracy reduces travel costs and improves customer satisfaction by ensuring timely arrivals. Set your travel preferences and travel mode so that scheduling reflects your organization’s routing decisions. Routing and travel time calculations are relevant to field appointments only.")
- [Routing Used for Workforce Scheduling Travel Time Calculations](https://help.salesforce.com/s/articleView?id=service.wfs_routing_travel_calculation.htm&release=264.0.0&type=5 "Workforce Scheduling calculates travel times so that mobile workers can complete more jobs in less time and arrive when customers expect them. Accurate routing reduces travel costs and improves service levels. Point-to-point predictive routing is the primary mechanism, with aerial routing as a fallback when a route can’t be predicted. Routing and travel time calculations are relevant to field appointments only.")