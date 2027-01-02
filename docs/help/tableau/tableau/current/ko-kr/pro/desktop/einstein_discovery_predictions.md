---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 729063c72e0c7dd70e5d39e9258b4f56ab374956a2fee2ce0ab8f0705a3a5dbc
title: Tableau에서 Einstein Discovery 예측 통합
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/einstein_discovery_predictions.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/einstein_discovery_predictions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c7c11c2ee04fd16c050c1228ee2a964fd1f38e29dc2f2853cf2f6c7021becd9
description: Integrate Einstein Discovery predictions into Tableau views via calculated fields and extensions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau에서 Einstein Discovery 예측 통합

Einstein Discovery의 동적 예측을 Tableau 뷰 및 대시보드에 표시할 수 있습니다. Tableau 2021.1 이상에서는 다음과 같은 방법으로 Einstein Discovery 예측 기능에 액세스할 수 있습니다.

- [Einstein Discovery 분석 확장 프로그램](#Analytic)에 연결하여 Tableau에서 Einstein Discovery로 구동되는 예측 모델과 상호 작용합니다.
- [Einstein Discovery에서 생성된 테이블 계산 스크립트](#Access)를 Tableau의 계산된 필드에 붙여 넣어 Tableau 통합 문서에 예측을 내장합니다.
- [Einstein Discovery 대시보드 확장 프로그램](#Einstein)을 사용하여 사용자에게 Tableau 데이터를 기반으로 하는 동적 예측을 필요에 따라 제공합니다.
- Tableau Prep에서는 [Einstein Discovery 예측 단계를 흐름에 추가](https://help.tableau.com/current/prep/ko-kr/prep_predictions.htm)하여 예측과 필요한 경우 개선 및 상위 요소로 흐름 출력을 보강할 수 있습니다.

**참고**: Einstein Discovery in Tableau에 대한 소개는 [tableau.com](https://www.tableau.com/ko-kr/)에서 [Einstein Discovery in Tableau](https://www.tableau.com/ko-kr/products/add-ons/einstein-discovery) 페이지 및 [데모](https://www.tableau.com/ko-kr/learn/webinars/einstein-discovery-tableau-demo)를 참조하십시오.

## Einstein Discovery란?

Einstein Discovery는 기계 학습 모델과 포괄적인 통계 분석을 사용하여 인공 지능의 성능으로 데이터 분석을 보완하는 분석 도구입니다. Einstein Discovery는 수백만 개의 데이터 행을 빠르게 검토하여 중요한 연관을 찾고, 결과를 예측하며, 이 예측된 결과를 개선할 방법을 제안합니다.

Einstein Discovery에 대한 자세한 내용은 [Trailhead](https://trailhead.salesforce.com/en/home)에서 [Einstein Discovery로 인사이트를 얻고 성과 개선하기](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery)를 참조하십시오.

**참고**: Einstein Discovery in Tableau는 [salesforce.com](https://www.salesforce.com/)에 의해 제공됩니다. 해당 약관에 대해서는 [salesforce.com](https://www.salesforce.com/)과의 계약을 참조하십시오.

## 액세스 요구 사항

Tableau에서 Einstein Discovery 예측을 구성하고 사용하려면 Tableau 통합 문서를 보는 모든 사용자에게 Salesforce 및 Tableau의 특정 라이선스, 액세스 및 사용 권한이 필요합니다.

#### Salesforce 요구 사항

Tableau와 Einstein Discovery 통합은 Tableau 버전 21.1 이상에서 지원됩니다. 통합에는 다음이 필요합니다.

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">요구 사항</th><th class="table--plain" style="text-align: left;">설명</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Salesforce 라이선스</b></p></td><td class="table--plain"><p>다음 라이선스 중 하나:</p><ul><li>Einstein Discovery in Tableau 라이선스</li><li>Tableau CRM Plus 라이선스</li><li>Einstein Predictions 라이선스</li></ul><p>이러한 라이선스는 추가 비용으로 제공됩니다.</p></td></tr><tr><td class="table--plain"><p><b>Salesforce 사용자 계정</b></p></td><td class="table--plain"><p>Einstein Discovery 액세스를 위해 구성된 계정입니다.</p><p>Einstein Discovery in Tableau 라이선스를 사용하는 경우 사용자 계정에 <b>View Einstein Discovery Recommendations Via Connect API</b>(연결 API를 통해 Einstein Discovery 추천 항목 보기) 시스템 권한이 할당되어 있어야 합니다.</p><p>Tableau CRM Plus 라이선스 또는 Einstein Predictions 라이선스를 사용하는 경우</p><ul><li>이미 배포된 Einstein Discovery 예측을 사용하여 예측을 확인하려면 계정에 <b>View Einstein Discovery Recommendations</b>(Einstein Discovery 추천 항목 보기) 시스템 권한이 할당되어 있어야 합니다.</li><li>Einstein Discovery에서 예측을 작성, 배포 및 관리하려면 계정에 <b>Manage Einstein Discovery</b>(Einstein Discovery 관리) 권한이 할당되어 있어야 합니다.</li></ul><p>사용자 계정을 구성하려면 Salesforce 도움말에서 <a href="https://help.salesforce.com/articleView?id=sf.bi_edd_help_setup.htm&amp;type=5" target="_blank" title="Salesforce 도움말의 Einstein Discovery 설정 도움말 항목에 대한 링크" alt="Link to Set Up Einstein Discovery help topic in Salesforce help.">Einstein Discovery 설정(영문)</a>을 참조하십시오.</p></td></tr><tr><td class="table--plain"><p><b>관리자 설정</b></p></td><td class="table--plain"><p>Salesforce 관리자는 다음을 수행해야 합니다.</p><ul><li><b>분석 확장 프로그램</b>: Tableau Server에 대한 <a href="https://help.salesforce.com/articleView?id=sf.connected_app_create.htm&amp;type=5" target="_blank">연결된 앱을 만들도록</a>(<a href="https://help.salesforce.com/articleView?id=sf.connected_app_create_basics.htm&amp;type=5" target="_blank">기본</a>) Salesforce를 구성합니다. Tableau Server에만 필요합니다.</li><li><b>대시보드 확장 프로그램: </b>Tableau Server 또는 Tableau Cloud 웹 사이트 도메인을 Salesforce CORS(Cross-Origin Resource Sharing) 허용 목록에 추가합니다.</li></ul></td></tr></tbody></table>

#### Tableau 요구 사항  
  

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">요구 사항</th><th class="table--plain" style="text-align: left;">설명</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Tableau 라이선스 및 사용 권한</b></p></td><td class="table--plain"><p>Einstein Discovery 대시보드 확장 프로그램을 구성해야 하는 작성자는 Creator 또는 Explorer 라이선스와 통합 문서 편집 및 저장을 허용하는 사용 권한이 필요합니다.</p><p>Creator, Explorer 및 Viewer(뷰어)는 Tableau에서 Einstein Discovery 대시보드 확장 프로그램의 예측에 액세스하려면 Salesforce 조직 계정에 로그인해야 합니다.</p></td></tr><tr><td class="table--plain"><p><b>Tableau 사용자 계정</b></p></td><td class="table--plain"><p>Tableau Cloud 및 Tableau Server에서 사용자는 Salesforce 사용자 계정 자격 증명을 Tableau 사용자 계정과 함께 저장할 수 있습니다.</p></td></tr><tr><td class="table--plain"><p><b>관리자 설정</b></p></td><td class="table--plain"><p>Tableau Server 관리자는 OAuth에 대해 Tableau Server를 구성해야 합니다(Tableau에서 예측에 액세스하는 데 사용됨). 자세한 내용은 Tableau Server 도움말에서 <a href="https://help.tableau.com/current/server/ko-kr/config_einstein_extensions.htm" target="_blank">Einstein Discovery 통합 구성</a>을 참조하십시오.</p><p>사용자가 게시된 테이블 계산에서 예측을 볼 수 있으려면 Tableau Server 관리자가 사이트에 대해 분석 확장 프로그램을 사용하도록 설정해야 합니다. 자세한 내용은 Tableau Server 도움말에서 <a href="https://help.tableau.com/current/server/ko-kr/config_r_tabpy.htm" target="_blank">분석 확장 프로그램에 대한 연결 구성</a>을 참조하십시오.</p><p>Tableau Server 구성에 대한 자세한 내용은 <a href="https://help.tableau.com/current/server/ko-kr/config_einstein_extensions.htm" target="_blank">Einstein Discovery 통합 구성(Tableau Server)</a>을 참조하십시오.</p><p>Tableau Cloud 구성에 대한 자세한 내용은 <a href="https://help.tableau.com/current/online/ko-kr/config_einstein_extensions.htm" target="_blank">Einstein Discovery 통합 구성(Tableau Cloud)</a>을 참조하십시오.</p></td></tr></tbody></table>

## Einstein Discovery 예측에 대한 분석 확장 프로그램 지원

Einstein Discovery in Tableau를 사용하면 Einstein Discovery의 신뢰할 수 있고 직관적인 예측 및 개선을 조직의 모든 Tableau 사용자에게 제공할 수 있습니다. 통합 문서 작성자는 Salesforce [Einstein Discovery](https://help.salesforce.com/articleView?id=sf.bi_edd_about.htm&type=5)에 배포된 예측 모델의 예측을 동적으로 통합하는 비주얼리제이션 및 대시보드를 작성하고 공유할 수 있습니다.

작성자는 통합 문서에 사용할 Einstein Discovery 분석 확장 프로그램을 설정한 다음 Einstein Discovery로 구동되는 예측을 Tableau에서 계산된 필드를 사용하여 직접 내장할 수 있습니다.

![Einstein Discovery에 연결하라는 메시지가 있는 대화 상자입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/external_analytics_05.png)

### Tableau 계산된 필드에서 Einstein Discovery 예측에 액세스

Tableau를 Einstein Discovery 분석 확장 프로그램에 연결하면 계산된 필드에 직접 예측을 내장할 수 있습니다. Salesforce에서 모델 관리자를 사용하여 Tableau 테이블 계산 스크립트를 자동 생성한 다음 이 스크립트를 Tableau 통합 문서에서 사용할 계산된 필드에 붙여 넣습니다. 테이블 계산 스크립트는 예측 ID를 호출하고 모델에 필요한 데이터를 전달하여 Salesforce에 배포된 예측 모델에 액세스합니다.

![정시 배송을 위한 예측 모델을 정의하는 스크립트를 표시하는 코드 조각입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/EDpredictions_calcfieldscript.png)

Tableau Desktop, Tableau Cloud 또는 Tableau Server에서 예측으로 향상된 비주얼리제이션을 만들거나 웹에 게시할 수 있습니다.

자세한 내용은 [분석 확장 프로그램에 식 전달](https://help.tableau.com/current/pro/desktop/ko-kr/r_connection_manage.htm)에서 [Einstein Discovery](https://help.tableau.com/current/pro/desktop/ko-kr/r_connection_manage.htm#Einstein2)를 참조하십시오.

## Tableau의 Einstein Discovery 대시보드 확장 프로그램

Einstein Discovery의 해석 가능한 예측을 필요할 때 Tableau 대시보드에 통합할 수 있습니다. 작성자는 워크시트와 대시보드를 만든 다음 선택한 Einstein Discovery 예측 정의를 사용하도록 Einstein Discovery 대시보드 확장 프로그램을 구성합니다. 예측 정의는 대시보드에서 사용 가능한 원본 데이터를 사용하여 예측을 도출합니다. 대시보드 Viewer(뷰어)와 사용자는 Tableau 비주얼리제이션의 다양한 마크를 클릭하여 예측을 탐색할 수 있습니다.

![Einstein Discovery의 예측이 포함된 대시보드의 예](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/EDpredictions_dashext_intro.gif)

자세한 내용은 [Tableau에서 Einstein Discovery 대시보드 확장 프로그램을 통해 예측 탐색](https://help.tableau.com/current/pro/desktop/ko-kr/einstein_discovery_dashboard_extension.htm)을 참조하십시오.

## 이 섹션의 다른 문서