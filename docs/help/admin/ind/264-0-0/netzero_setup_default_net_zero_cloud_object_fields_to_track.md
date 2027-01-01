---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64afba4e52a95bd0b4f7f1901becbbd9cafe0fbb132f4fbd4631b6fa78e95e09
title: Default Net Zero Cloud Object Fields to Track
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_default_net_zero_cloud_object_fields_to_track.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_default_net_zero_cloud_object_fields_to_track.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b34599026d77d527c5adb0a9f9374cf3d7edc6a579a697c703215c6e0d43a56
description: Turn on Set Net Zero Cloud Defaults to enable tracking on the key Net Zero Cloud objects and fields for carbon footprint, assets, and annual emissions inventory, and other objects that are listed in this section. Manually select tracking for additional objects and fields or disable tracking by deselecting the objects and fields that are selected by default. If you turn off Set Net Zero Cloud Defaults, you disable tracking for only the objects and fields that are selected for tracking by default. The objects and fields that you manually select aren't affected.
products:
  - Net Zero
release: "264"
---
# Default Net Zero Cloud Object Fields to Track

Turn on Set Net Zero Cloud Defaults to enable tracking on the key Net Zero Cloud objects and fields for carbon footprint, assets, and annual emissions inventory, and other objects that are listed in this section. Manually select tracking for additional objects and fields or disable tracking by deselecting the objects and fields that are selected by default. If you turn off Set Net Zero Cloud Defaults, you disable tracking for only the objects and fields that are selected for tracking by default. The objects and fields that you manually select aren't affected.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Air Travel Emissions Factor

 
| Field Label | Field Name |
| --- | --- |
| CH4/Passenger-km for Long-Haul (kg CO2e) | Ch4PsgrKmLongHaulInKgCo2e |
| CH4/Passenger-km for Medium-Haul (kg CO2e) | Ch4PsgrKmMediumHaulInKgCo2e |
| CH4/Passenger-km for Short-Haul (kg CO2e) | Ch4PsgrKmShortHaulInKgCo2e |
| CH4/Passenger-mile for Long-Haul (kg CO2e) | Ch4PsgrMileLongHaulInKgCo2e |
| CH4/Passenger-mile for Medium-Haul (kg CO2e) | Ch4PsgrMileMediumHaulInKgCo2e |
| CH4/Passenger-mile for Short-Haul (kg CO2e) | Ch4PsgrMileShortHaulInKgCo2e |
| CO2/Passenger-km for Long-Haul (kg) | Co2PsgrKmLongHaulInKg |
| CO2/Passenger-km for Medium-Haul (kg) | Co2PsgrKmMediumHaulInKg |
| CO2/Passenger-km for Short-Haul (kg) | Co2PsgrKmShortHaulInKg |
| CO2/Passenger-mile for Long-Haul (kg) | Co2PsgrMileLongHaulInKg |
| CO2/Passenger-mile for Medium-Haul (kg) | Co2PsgrMileMediumHaulInKg |
| CO2/Passenger-mile for Short-Haul (kg) | Co2PsgrMileShortHaulInKg |
| Distance Unit | DistanceUnit |
| Long-Haul Minimum Distance | LongHaulMinimumDistance |
| Medium-Haul Maximum Distance | MediumHaulMaximumDistance |
| N2O/Passenger-km for Long-Haul (kg CO2e) | N2oPsgrKmLongHaulInKgCo2e |
| N2O/Passenger-km for Medium-Haul (kg CO2e) | N2oPsgrKmMediumHaulInKgCo2e |
| N2O/Passenger-km for Short-Haul (kg CO2e) | N2oPsgrKmShortHaulInKgCo2e |
| N2O/Passenger-mile for Long-Haul (kg CO2e) | N2oPsgrMileLongHaulInKgCo2e |
| N2O/Passenger-mile for Medium-Haul (kg CO2e) | N2oPsgrMileMediumHaulInKgCo2e |
| N2O/Passenger-mile for Short-Haul (kg CO2e) | N2oPsgrMileShortHaulInKgCo2e |
| Short-Haul Maximum Distance | ShortHaulMaximumDistance |

## Air Travel Energy Use

 
| Field Label | Field Name |
| --- | --- |
| CH4/Passenger-mile (kg CO2e) | Ch4PassengerMileInKgCo2e |
| CO2/Passenger-mile (kg) | Co2PassengerMileInKg |
| N2O/Passenger-mile (kg CO2e) | N2oPassengerMileInKgCo2e |
| Segment Distance | SegmentDistance |
| Segment Distance (Miles) | SegmentDistanceInMiles |
| Segment Distance Unit | SegmentDistanceUnit |
| Supplemental Scope 3 Emissions | SuplScope3Emissions |
| Vendor-Provided Emissions (tCO2e) | VendorProvidedEmissionsInTco2e |

## Clean Energy Project

 
| Field Label | Field Name |
| --- | --- |
| Electricity Emissions Factors | ElectrEmissionsFactorsId |

## Electricity Emissions Factor Set

 
| Field Label | Field Name |
| --- | --- |
| CH4 Emissions Rate (tonnes/GWh) | Ch4EmissionRateInTgwh |
| CO2 Emissions Rate (tonnes/MWh) | Co2EmissionRateInTmwh |
| Location-Based Biomass Mix Percentage | LocationBasedBiomassMixPct |
| Location-Based Coal Mix Percentage | LocationBasedCoalMixPct |
| Location-Based Gas Mix Percentage | LocationBasedGasMixPct |
| Location-Based Hydroelectricity Mix Percentage | LocationBasedHydroMixPct |
| Location-Based Nuclear Mix Percentage | LocationBasedNuclearMixPct |
| Location-Based Oil Mix Percentage | LocationBasedOilMixPct |
| Location-Based Other Fuel Mix Percentage | LocationBasedOtherFuelMixPct |
| Location-Based Solar Mix Percentage | LocationBasedSolarMixPct |
| Location-Based Wind Mix Percentage | LocationBasedWindMixPct |
| Location-Based Geothermal Mix Percentage | LocBasedGeothermalMixPct |
| Location-Based Other Fossil Fuel Mix Percentage | LocBasedOtherFossilFuelMixPct |
| Market-Based Biomass Mix Percentage | MarketBasedBiomassMixPct |
| Market-Based Coal Mix Percentage | MarketBasedCoalMixPct |
| Market-Based Gas Mix Percentage | MarketBasedGasMixPct |
| Market-Based Hydroelectric Mix Percentage | MarketBasedHydroMixPct |
| Market-Based Nuclear Mix Percentage | MarketBasedNuclearMixPct |
| Market-Based Oil Mix Percentage | MarketBasedOilMixPct |
| Market-Based Other Fuel Mix Percentage | MarketBasedOtherFuelMixPct |
| Market-Based Solar Mix Percentage | MarketBasedSolarMixPct |
| Market-Based Wind Mix Percentage | MarketBasedWindMixPct |
| Market-Based Geothermal Mix Percentage | MktBasedGeothermalMixPct |
| Market-Based Other Fossil Fuel Mix Percentage | MktBasedOtherFossilFuelMixPct |
| Market-Based CH4 Emissions Rate (tonnes/GWh) | MktBsdCh4EmssnRtInTgwh |
| Market-Based CO2e Emissions Rate (tonnes/MWh) | MktBsdCo2eEmissionRateInTmwh |
| Market-Based CO2 Emissions Rate (tonnes/MWh) | MktBsdCo2EmssnRtInTmwh |
| Market-Based N2O Emissions Rate (tonnes/GWh) | MktBsdN2oEmssnRtInTgwh |
| N2O Emissions Rate (tonnes/GWh) | N2oEmissionRateInTgwh |

## Energy Attribute Certificate Credit

 
| Field Label | Field Name |
| --- | --- |
| Energy Attribute Certificate Purchase | EnergyAttrCertPurchaseId |

## Energy Attribute Certificate Purchase

 
| Field Label | Field Name |
| --- | --- |
| Clean Energy Project | CleanEnergyProjectId |

## Energy Attribute Credit Distribution

 
| Field Label | Field Name |
| --- | --- |
| Energy Attribute Certificate Credit | EnergyAttrCertCreditId |
| Energy Attribute Credits Allocated (MWh) | EnrgyAttrCreditsAllocInMwh |

## Freight Hauling Emissions Factor

 
| Field Label | Field Name |
| --- | --- |
| CH4 Emissions Factor | Ch4EmissionsFactor |
| CH4 Emissions Factor Unit | Ch4EmissionsFactorUnit |
| CO2 Emissions Factor | Co2EmissionsFactor |
| CO2 Emissions Factor Unit | Co2EmissionsFactorUnit |
| Freight Hauling Mode | FreightHaulingMode |
| N2O Emissions Factor Unit | N2oEmissionsFactorUnit |
| Other Emissions Factors | OtherEmssnFctrId |

## Freight Hauling Energy Use

 
| Field Label | Field Name |
| --- | --- |
| CH4 Emissions (kg) | Ch4EmissionsInKg |
| CO2 Emissions (kg) | Co2EmissionsInKg |
| Distance Unit | DistanceUnit |
| Freight Hauling Mode | FreightHaulingMode |
| Freight Hauling Emissions Factors | FrgtHaulingEmssnFctrId |
| N2O Emissions (kg) | N2oEmissionsInKg |
| Supplemental Scope 3 Emissions | SuplScope3Emissions |
| Weight Unit | WeightUnit |

## Generated Waste

 
| Field Label | Field Name |
| --- | --- |
| Disposal Site Type | DisposalSiteType |
| Disposed Waste Quantity | DisposedWasteQuantity |
| Disposed Waste Quantity in Tonnes | DisposedWasteQuantityinTonnes |
| Disposed Waste Quantity Unit | DisposedWasteQuantityUnit |
| Scope 3 Emissions Source | Scope3EmssnSrc |
| Stationary Asset Environmental Source | StnryAssetEnvrSrc |
| Supplemental Scope 1 Emissions (tCO2e) | SuplScope1EmissionsInTco2e |
| Supplemental Scope 3 Downstream Emissions from End-of-Life Treatment of Sold Products (tCO2e) | SuplScp3DnstrmEndLifeSoldPrdct |
| Supplemental Scope 3 Upstream Emissions from Waste Generated in Operations (tCO2e) | SuplScp3UpstrmWstGenInOper |

## Ground Travel Emissions Factor

 
| Field Label | Field Name |
| --- | --- |
| Distance Unit | DistanceUnit |
| CH4 Emissions Rate for Personal Car (Kg /Distance Unit) | PersCarEmssnInKgCh4DstnUnit |
| CO2 Emissions Rate for Personal Car (Kg /Distance Unit) | PersCarEmssnInKgCo2DstnUnit |
| Personal Car Emissions (kg CO2e/Distance Unit) | PersCarEmssnInKgCo2eDstnUnit |
| N2O Emissions Rate for Personal Car (Kg /Distance Unit) | PersCarEmssnInKgN2oDstnUnit |
| CH4 Emissions Rate for Taxi (Kg/Distance Unit) | TaxiEmssnInKgCh4DstnUnit |
| CO2 Emissions Rate for Taxi (Kg/Distance Unit) | TaxiEmssnInKgCo2DstnUnit |
| Taxi Emissions (kg CO2e/Distance Unit) | TaxiEmssnInKgCo2eDstnUnit |
| N2O Emissions Rate for Taxi (Kg/Distance Unit) | TaxiEmssnInKgN2oDstnUnit |
| Taxi Rate (Cost/Distance Unit) | TaxiRateForDstnUnit |
| CH4 Emissions Rate for Train (Kg/Distance Unit) | TrainEmssnInKgCh4DstnUnit |
| CO2 Emissions Rate for Train (Kg/Distance Unit) | TrainEmssnInKgCo2DstnUnit |
| Train Emissions (kg CO2e/Distance Unit) | TrainEmssnInKgCo2eDstnUnit |
| N2O Emissions Rate for Train (Kg/Distance Unit) | TrainEmssnInKgN2oDstnUnit |
| Train Rate (Cost/Distance Unit) | TrainRateForDstnUnit |

## Ground Travel Energy Use

 
| Field Label | Field Name |
| --- | --- |
| Distance | Distance |
| Distance Unit | DistanceUnit |
| Expense Type | ExpenseType |
| Ground Travel Emissions Factors | GroundTravelEmssnFctr |
| Procurement Emissions Factor Set Item | PcmtEmssnFctrSetItem |
| Supplemental Scope 3 Emissions | SuplScope3Emissions |
| Trip Cost | TripCost |

## Hotel Stay Emissions Factor

 
| Field Label | Field Name |
| --- | --- |
| Hotel Stay Emissions (kg CO2e/Night) | HotelStayEmssnInKgCo2eNight |

## Hotel Stay Energy Use

 
| Field Label | Field Name |
| --- | --- |
| Emissions Factor/Room per Night (kg CO2e) | EmissionFctrKgCo2eRoomPerNight |
| Hotel Stay Emissions Factor | HotelStayEmssnFctr |
| Number of Rooms | RoomCount |
| Number of Nights | StayNightsCount |
| Supplemental Scope 3 Emissions | SuplScope3Emissions |

## Other Emissions Factor Set

 
| Field Label | Field Name |
| --- | --- |
| CH4 Global Warming Potential | Ch4GlblWarmingPot |
| N2O Global Warming Potential | N2oGlblWarmingPot |
| Refrigerant Leakage Rate (kg/sqft) | RefrigerantLeakageRtInKgSqft |

## Other Emissions Factor Set Item

 
| Field Label | Field Name |
| --- | --- |
| Calorific Value | CalorificValue |
| Calorific Value Unit | CalorificValueUnit |
| CH4 Emissions Factor | Ch4EmissionFactor |
| CH4 Emissions Factor Unit | Ch4EmissionFactorUnit |
| CO2 Emissions Factor | Co2EmissionFactor |
| CO2 Emissions Factor Unit | Co2EmissionFactorUnit |
| N2O Emissions Factor | N2oEmissionFactor |
| N2O Emissions Factor Unit | N2oEmissionFactorUnit |
| Supplied CO2e Emissions Factor | SuppliedEmissionsFactor |

## Procurement Emissions Factor Set Item

 
| Field Label | Field Name |
| --- | --- |
| Total Scope 3 Emissions per Million Spent (tCO2e) | TotScpe3EmssnPerMillionSpent |

## Product Emissions Factor

 
| Field Label | Field Name |
| --- | --- |
| Total Emissions Value (tCO2e/UoM) | TotalEmissionsValue |

## Rental Car Emissions Factor

 
| Field Label | Field Name |
| --- | --- |
| Fuel Efficiency | FuelEfficiency |
| Fuel Efficiency Unit | FuelEfficiencyUnit |
| Other Emissions Factors | OtherEmssnFctrId |

## Rental Car Energy Use

 
| Field Label | Field Name |
| --- | --- |
| CH4 Emissions (kg) | Ch4EmissionsInKg |
| CO2 Emissions (kg) | Co2EmissionsInKg |
| Distance | Distance |
| Distance Unit | DistanceUnit |
| Fuel Efficiency (mpg) | FuelEfficiencyInMpg |
| N2O Emissions (kg) | N2oEmissionsInKg |
| Rental Car Emissions Factor | RentalCarEmssnFctr |
| Supplemental Scope 3 Emissions | SuplScope3Emissions |
| Total Fuel Consumption (US Gallons) | TotalFuelConsumptionInGal |
| Vendor-Provided Emissions (tCO2e) | VendorProvidedEmissionsInTco2e |

## Scope 3 Carbon Footprint

 
| Field Label | Field Name |
| --- | --- |
| Reporting Date | ReportingDate |

## Scope 3 Procurement Item

 
| Field Label | Field Name |
| --- | --- |
| Scope 3 Spend-Based Emissions (tCO2e) | CalculatedScope3EmssnInTco2e |
| Procurement Emissions Factor Set Item | PcmtEmssnFctrSetItem |
| Procurement Summary | ProcurementSummary |
| Product Emissions Factor | ProductEmissionsFactor |
| Purchase Quantity | PurchaseQuantity |
| Scope 3 Emissions Calculation Type | Scope3EmissionsCalculationType |
| Scope 3 Quantity-Based Emissions (tCO2e) | Scp3QtyBsdEmssnInTco2e |
| Spent Amount | SpentAmount |
| Spent Date | SpentDate |
| Sustainability Scorecard | SustainabilityScorecard |
| Total Scope 3 Emissions per Million Spent (tCO2e) | TotScpe3EmssnPerMillionSpent |
| Scope 3 Emissions Override (tCO2e) | VendorPrvdScope3EmssnInTco2e |

## Scope 3 Procurement Summary

 
| Field Label | Field Name |
| --- | --- |
| Inflation Rate | InflationRate |
| Scope 3 Carbon Footprint | Scope3CrbnFtprntId |

## Stationary Asset Energy Use

 
| Field Label | Field Name |
| --- | --- |
| Allocated Renewable Energy Override (kWh) | AllocatedRenewableEnergyInKwh |
| Allocated Energy Attribute Credits from Biomass (kWh) | AllocEnrgyAttrCrBiomass |
| Allocated Energy Attribute Credits from Geothermal (kWh) | AllocEnrgyAttrCrGeothermal |
| Allocated Energy Attribute Credits (kWh) | AllocEnrgyAttrCrInKwh |
| Allocated Energy Attribute Credits from Solar (kWh) | AllocEnrgyAttrCrSolar |
| Allocated Energy Attribute Credits from Wind (kWh) | AllocEnrgyAttrCrWind |
| Electricity Emissions Factors | ElectricityEmissionFactors |
| End Date | EndDate |
| Fuel Consumption | FuelConsumption |
| Fuel Consumption (kWh) | FuelConsumptionInKwh |
| Fuel Consumption Unit | FuelConsumptionUnit |
| Fuel Consumption Unit Reference | FuelConsumptionUnitRef |
| Fuel Type | FuelType |
| Location-Based Electricity from Biomass (kWh) | LocBasedElectrFrBiomassInKwh |
| Location-Based Electricity from Hydro (kWh) | LocBasedElectrFromHydroInKwh |
| Location-Based Electricity from Solar (kWh) | LocBasedElectrFromSolarInKwh |
| Location-Based Electricity from Wind (kWh) | LocBasedElectrFromWindInKwh |
| Location-Based Electricity from Geothermal (kWh) | LocBsdElectrFrGeothermalInKwh |
| Market-Based Electricity from Biomass (kWh) | MktBasedElectrFrBiomassInKwh |
| Market-Based Electricity from Hydro (kWh) | MktBasedElectrFromHydroInKwh |
| Market-Based Electricity from Solar (kWh) | MktBasedElectrFromSolarInKwh |
| Market-Based Electricity from Wind (kWh) | MktBasedElectrFromWindInKwh |
| Market-Based Electricity from Geothermal (kWh) | MktBsdElectrFrGeothermalInKwh |
| Market-Based Electricity Emissions Factors | MktBsdElectriEmssnFctr |
| Occupied Floor Area | OccupiedFloorArea |
| Occupied Floor Area (sqft) | OccupiedFloorAreaInSqft |
| Occupied Floor Area Unit | OccupiedFloorAreaUnit |
| Other Emissions Factors | OtherEmssnFctr |
| Power Usage Effectiveness | PowerUsageEffectiveness |
| Renewable Energy Type Override | RenewableEnergyType |
| Scope 1 Emissions (tCO2e) | Scope1EmissionsInTco2e |
| Scope 2 Location-Based Emissions (tCO2e) | Scope2LocBasedEmssnInTco2e |
| Scope 2 Market-Based Emissions (tCO2e) | Scope2MktBasedEmssnInTco2e |
| Scope 3 Downstream Emissions (tCO2e) | Scope3DnstrmEmissionsInTco2e |
| Scope 3 Upstream Emissions (tCO2e) | Scope3UpstrmEmissionsInTco2e |
| Start Date | StartDate |
| Stationary Asset Environmental Source | StnryAssetEnvrSrc |
| Supplemental Scope 1 Emissions | SuplScope1Emissions |
| Supplemental Scope 2 Location-Based Emissions | SuplScope2LocationBasedEmssn |
| Supplemental Scope 2 Market-Based Emissions | SuplScope2MarketBasedEmssn |
| Supplemental Scope 3 Downstream Emissions | SuplScope3DnstrmEmissions |
| Supplemental Scope 3 Upstream Emissions | SuplScope3UpstrmEmissions |
| Total Floor Area | TotalFloorArea |
| Total Floor Area (sqft) | TotalFloorAreaInSqft |
| Total Floor Area Unit | TotalFloorAreaUnit |
| Total Fuel Consumption (kWh) | TotalFuelConsumptionInKwh |
| Total Renewable Energy Excluding Hydro (kWh) | TotRnwlEnrgyExclHydroInKwh |

## Sustainability Scorecard

 
| Field Label | Field Name |
| --- | --- |
| Allocation Status | AllocationStatus |
| Annual Spend Based Scope 3 Emissions | CompanyAnnualExpenditureEmssn |
| Final Scorecard Emissions | FinalScorecardEmissions |
| Scope 3 Emissions Calculation Measure | Scope3EmssnCalculationMeasure |

## Vehicle Asset Emissions Source

 
| Field Label | Field Name |
| --- | --- |
| Carbon Emissions Scope Allocation | CrbnEmssnScopeAlloc |
| Company-Owned Asset | IsCompanyOwnedAsset |

## Vehicle Asset Energy Use

 
| Field Label | Field Name |
| --- | --- |
| Aircraft Fuel Economy | AircraftFuelEconomy |
| Aircraft Fuel Economy (gal/h) | AircraftFuelEconomyInGph |
| Aircraft Fuel Economy Unit | AircraftFuelEconomyUnit |
| Distance | Distance |
| Distance Unit | DistanceUnit |
| Flight Duration (Hours) | FlightDurationInHours |
| Fuel Consumption | FuelConsumption |
| Fuel Consumption Unit | FuelConsumptionUnit |
| Sustainability Unit of Measure | FuelConsumptionUnitRef |
| Fuel Efficiency | FuelEfficiency |
| Fuel Efficiency Unit | FuelEfficiencyUnit |
| Fuel Type | FuelType |
| Supplemental Scope 1 Emissions | SuplScope1Emissions |
| Supplemental Scope 2 Location-Based Emissions | SuplScope2LocationBasedEmssn |
| Supplemental Scope 2 Market-Based Emissions | SuplScope2MarketBasedEmssn |
| Supplemental Scope 3 Downstream Emissions | SuplScope3DnstrmEmissions |
| Supplemental Scope 3 Upstream Emissions | SuplScope3UpstrmEmissions |
| Total Fuel Consumption (US Gallons) | TotalFuelConsumptionInGal |
| Total Fuel Consumption (Liters) | TotalFuelConsumptionInLiter |
| Vehicle Asset Emissions Source | VehicleAssetEmssnSrc |

## Waste Disposal Emissions Factor Set Item

 
| Field Label | Field Name |
| --- | --- |
| Emissions Factor Value (tCO2e/Tonne Waste Material) | EmssnFctrTco2eTonneWstMtrl |