---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d4803b826be19ace306c51ef37f30c8a17a7d7570faac6c8b48050302ef488b2
title: Einstein Discovery 통합 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/config_einstein_extensions.md
canonical_url: https://help.tableau.com/current/online/ko-kr/config_einstein_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf1766b4564128ffe5c07e64c9d344dc674318327c94b79522969d8167f9e012
description: Configure Einstein Discovery integration for dashboards, analytics, and Prep flows in Tableau Cloud.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Einstein Discovery 통합 구성

2021년 3월부터 Tableau Cloud는 Einstein Discovery 통합을 지원합니다. 따라서 대시보드의 작성자와 Viewer(뷰어)에게 Einstein Discovery 예측을 제공할 수 있습니다. 이제 버전 2021.2.0부터 Einstein Discovery 예측을 웹에서 흐름을 작성할 때 사용할 수 있습니다.

Einstein Discovery in Tableau는 [salesforce.com](http://salesforce.com/)에 의해 제공됩니다. 해당 약관에 대해서는 [salesforce.com](http://salesforce.com/)과의 계약을 참조하십시오.

라이선스 및 사용 권한 요구 사항을 포함하여 Tableau에서 Einstein Discovery 예측을 사용하는 방법에 대한 자세한 내용은 Tableau Desktop 및 웹 작성 도움말에서 [Tableau에서 Einstein Discovery 예측 통합](https://help.tableau.com/current/pro/desktop/ko-kr/einstein_discovery_predictions.htm)을 참조하십시오. 흐름에 예측을 추가하는 방법에 대한 자세한 내용은 [흐름에 Einstein Discovery 예측 추가](https://help.tableau.com/current/prep/ko-kr/prep_predictions.htm)를 참조하십시오.

## Einstein Discovery 대시보드 확장 프로그램

Einstein Discovery 대시보드 확장 프로그램을 사용하면 통합 문서 작성자가 Tableau에서 실시간 예측을 표시할 수 있습니다. 대시보드 확장 프로그램은 Tableau 통합 문서의 원본 데이터와 Salesforce에 배포 된 Einstein Discovery 기반 모델을 사용하여 필요 시 대화형으로 예측을 제공합니다.

기본적으로 저장된 OAuth 액세스 토큰을 Tableau Cloud 사이트 구성에 사용할 수 있습니다. 따라서 Einstein Discovery를 호스팅하는 Salesforce 조직에서는 CORS(Cross-Origin Resource Sharing)를 구성하기만 하면 됩니다. 이 구성을 수행하려면 Salesforce 조직에 사용 권한이 있어야 합니다. 필요한 라이선스 및 사용 권한에 대한 자세한 내용은 [액세스 요구 사항 - Einstein Discovery](https://help.tableau.com/current/pro/desktop/ko-kr/einstein_discovery_predictions.htm#Requirem)를 참조하십시오. Salesforce의 CORS 구성에 대한 자세한 내용은 [Salesforce.com에서 Tableau Cloud의 Einstein Discovery 통합에 대한 CORS 구성](https://help.tableau.com/current/online/ko-kr/config_cors_sfdc.htm)을 참조하십시오.

## Einstein Discovery 분석 확장 프로그램

Einstein Discovery 분석 확장 프로그램은 사용자가 Tableau의 계산된 필드에 직접 예측을 포함할 수 있는 기능을 제공합니다. 테이블 계산 스크립트는 모델에 필요한 관련 예측 ID 및 입력 데이터를 전달하여 Salesforce에 배포된 모델의 예측을 요청합니다. Salesforce에서 모델 관리자를 사용하여 Tableau 테이블 계산 스크립트를 자동 생성한 다음 이 스크립트를 Tableau 통합 문서에서 사용할 계산된 필드에 붙여 넣습니다.

기본적으로 저장된 OAuth 액세스 토큰을 Tableau Cloud 사이트 구성에 사용할 수 있습니다. 따라서 Einstein Discovery를 호스팅하는 Salesforce 조직에서는 CORS(Cross-Origin Resource Sharing)를 구성하기만 하면 됩니다. 이 구성을 수행하려면 Salesforce 조직에 관리자 권한이 있어야 합니다. 자세한 내용은 [Salesforce.com에서 Tableau Cloud의 Einstein Discovery 통합에 대한 CORS 구성](https://help.tableau.com/current/online/ko-kr/config_cors_sfdc.htm)을 참조하십시오.

## Einstein Discovery Tableau Prep 확장 프로그램

_버전 2021.2.0부터 Tableau Server 및 Tableau Cloud에서 지원됨_

Einstein Discovery Tableau Prep 확장 프로그램을 통해 사용자는 웹에서 흐름을 작성할 때 흐름에 Einstein 예측을 직접 내장할 수 있습니다.

기본적으로 Tableau Cloud 사이트 구성에서는 저장된 OAuth 액세스 토큰이 허용되므로 서버에 대해 Tableau Prep 확장 프로그램을 사용하도록 설정하기만 하면 됩니다. 이 구성을 수행하려면 Salesforce 조직에 관리자 권한이 있어야 합니다. 자세한 내용은 [Tableau Prep 확장 프로그램 사용](https://help.tableau.com/current/server/ko-kr/web_author_flows.htm)을 참조하십시오.

## 이 섹션의 다른 문서