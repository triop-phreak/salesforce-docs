---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 17c931d107c48e6d5e99cd930d3174c9e33fa78badb54ce4ce1d345ceeb6c8f7
title: Einstein Discovery 통합 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/config_einstein_extensions.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/config_einstein_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f02cba70d92f12e952e1fd9f1d27f0ffbf028b98c572ead9df986979d6052ea1
description: Configure Einstein Discovery integration for dashboards, analytics, and Prep flows in Tableau Cloud.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Einstein Discovery 통합 구성

버전 2021.1.0부터 Tableau Server는 Einstein Discovery 통합을 지원합니다. 따라서 통합 문서 및 대시보드의 작성자와 Viewer(뷰어)에게 Einstein Discovery 예측을 제공할 수 있습니다. 이제 버전 2021.2.0부터 Einstein Discovery 예측을 웹에서 흐름을 작성할 때 사용할 수 있습니다.

Einstein Discovery in Tableau는 [salesforce.com](http://salesforce.com/)에 의해 제공됩니다. 해당 약관에 대해서는 [salesforce.com](http://salesforce.com/)과의 계약을 참조하십시오.

Einstein Discovery를 Tableau Server와 통합하려면 Tableau Server에서 필요한 일부 구성 단계를 수행하고 Einstein Discovery를 실행하는 Salesforce 조직에서 일부 단계를 수행해야 합니다. 이 개요에서는 대시보드 확장 프로그램, 분석 확장 프로그램과 Tableau Prep 확장 프로그램에 대한 단계를 설명하고 서버 구성을 완료하기 위한 단계가 포함된 특정 항목에 대한 링크를 제공합니다.

라이선스 및 사용 권한 요구 사항을 포함하여 Tableau에서 Einstein Discovery 예측을 사용하는 방법에 대한 자세한 내용은 Tableau Desktop 및 웹 작성 도움말에서 [Tableau에서 Einstein Discovery 예측 통합](https://help.tableau.com/current/pro/desktop/ko-kr/einstein_discovery_predictions.htm)을 참조하십시오. 흐름에 예측을 추가하는 방법에 대한 자세한 내용은 [흐름에 Einstein Discovery 예측 추가](https://help.tableau.com/current/prep/ko-kr/prep_predictions.htm)를 참조하십시오.

## Einstein Discovery 대시보드 확장 프로그램

Einstein Discovery 대시보드 확장 프로그램을 사용하면 통합 문서 작성자가 Tableau에서 실시간 예측을 표시할 수 있습니다. 대시보드 확장 프로그램은 Tableau 통합 문서의 원본 데이터와 Salesforce에 배포 된 Einstein Discovery 기반 모델을 사용하여 필요 시 대화형으로 예측을 제공합니다.

Einstein Discovery 대시보드 확장 프로그램에 대해 Tableau Server를 구성하려면 다음을 수행해야 합니다.

1. Tableau Server:
    1. 저장된 OAuth 토큰을 Tableau Server의 데이터 연결 및 확장 프로그램에 사용하도록 설정합니다. [저장된 액세스 토큰 허용](https://help.tableau.com/current/server-linux/ko-kr/allow_saved_tokens.htm)
    2. 서버에 대한 대시보드 확장 프로그램을 사용하도록 설정합니다. [Tableau Server에서 대시보드 및 비주얼리제이션 확장 프로그램 관리](https://help.tableau.com/current/server-linux/ko-kr/dashboard_extensions_server.htm)를 참조하십시오.
2. Einstein Discovery를 실행하는 조직의 Salesforce:
    1. [Salesforce.com에서 Tableau Server의 Einstein Discovery 통합에 대한 CORS 구성](https://help.tableau.com/current/server-linux/ko-kr/config_cors_sfdc.htm)합니다.
    2. Tableau CRM을 실행하는 조직의 Salesforce에서 연결된 앱을 만듭니다. [1단계: Salesforce에서 앱 통합 구성](https://help.tableau.com/current/server-linux/ko-kr/config_oauth_sfdc.htm#createSF-connectedApp)를 참조하십시오.
3. Tableau Server에서 연결된 앱의 정보를 사용하여 저장된 SF OAuth 자격 증명에 대해 서버를 구성합니다. [2단계: Salesforce.com OAuth에 대해 Tableau Server 구성](https://help.tableau.com/current/server-linux/ko-kr/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## Einstein Discovery 분석 확장 프로그램

Einstein Discovery 분석 확장 프로그램은 사용자가 Tableau의 계산된 필드에 직접 예측을 포함할 수 있는 기능을 제공합니다. 테이블 계산 스크립트는 모델에 필요한 관련 예측 ID 및 입력 데이터를 전달하여 Salesforce에 배포된 모델의 예측을 요청합니다. Salesforce에서 모델 관리자를 사용하여 Tableau 테이블 계산 스크립트를 자동 생성한 다음 이 스크립트를 Tableau 통합 문서에서 사용할 계산된 필드에 붙여 넣습니다.

Einstein Discovery 분석 확장 프로그램에 대해 Tableau Server를 구성하려면 다음을 수행해야 합니다.

1. Tableau Server:
    1. 저장된 OAuth 토큰을 Tableau Server의 데이터 연결 및 확장 프로그램에 사용하도록 설정합니다. [저장된 액세스 토큰 허용](https://help.tableau.com/current/server-linux/ko-kr/allow_saved_tokens.htm)
    2. 서버에 분석 확장 프로그램을 사용하도록 설정하고 연결 유형을 구성합니다. 자세한 내용은 [분석 확장 프로그램에 대한 연결 구성](https://help.tableau.com/current/server-linux/ko-kr/config_r_tabpy.htm)을 참조하십시오.
2. Einstein Discovery를 실행하는 조직의 Salesforce에서 연결된 앱을 만듭니다. [1단계: Salesforce에서 앱 통합 구성](https://help.tableau.com/current/server-linux/ko-kr/config_oauth_sfdc.htm#createSF-connectedApp)를 참조하십시오.
3. Tableau Server에서 연결된 앱의 정보를 사용하여 저장된 SF OAuth 자격 증명에 대해 서버를 구성합니다. [2단계: Salesforce.com OAuth에 대해 Tableau Server 구성](https://help.tableau.com/current/server-linux/ko-kr/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## Einstein Discovery Tableau Prep 확장 프로그램

_버전 2021.2.0부터 Tableau Server 및 Tableau Cloud에서 지원됨_

Einstein Discovery Tableau Prep 확장 프로그램을 통해 사용자는 웹에서 흐름을 작성할 때 흐름에 Einstein 예측을 직접 내장할 수 있습니다.

Einstein Discovery Tableau Prep 확장 프로그램에 대해 Tableau Server 또는 Tableau Cloud를 구성하려면 다음을 수행해야 합니다.

1. Tableau Server:
    1. 저장된 OAuth 토큰을 Tableau Server의 데이터 연결 및 확장 프로그램에 사용하도록 설정합니다. [저장된 액세스 토큰 허용](https://help.tableau.com/current/server-linux/ko-kr/allow_saved_tokens.htm)을 참조하십시오.
    2. 서버에 대해 Tableau Prep 확장 프로그램을 사용하도록 설정합니다. [Tableau Prep 확장 프로그램 사용](https://help.tableau.com/current/server-linux/ko-kr/web_author_flows.htm#prep_extensions)을 참조하십시오.
2. Einstein Discovery를 실행하는 조직의 Salesforce에서 연결된 앱을 만듭니다. [1단계: Salesforce에서 앱 통합 구성](https://help.tableau.com/current/server-linux/ko-kr/config_oauth_sfdc.htm#createSF-connectedApp)를 참조하십시오.
3. Tableau Server에서 연결된 앱의 정보를 사용하여 저장된 SF OAuth 자격 증명에 대해 서버를 구성합니다. [2단계: Salesforce.com OAuth에 대해 Tableau Server 구성](https://help.tableau.com/current/server-linux/ko-kr/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## 이 섹션의 다른 문서