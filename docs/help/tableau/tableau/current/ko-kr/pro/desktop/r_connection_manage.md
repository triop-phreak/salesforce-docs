---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 49000b5f0a3509f675e047e1cf14df4eb912e6e21515d622909d901daabcb3d6
title: 분석 확장 프로그램에 식 전달
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/r_connection_manage.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/r_connection_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 674b178e45426dfa9db6cf0aabec6fdc31c23fa89191f03138539cd157f8db28
description: Configure analytics extensions and pass expressions using SCRIPT functions.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 분석 확장 프로그램에 식 전달

버전 2021.2부터 모든 사이트에 분석 확장 프로그램 연결을 여러 개 만들 수 있습니다.2021.2 이전 버전은 모든 사이트에 대해 분석 확장 프로그램이 한 개로 제한됩니다.

분석 확장 프로그램에 대한 연결을 만든 후에는 계산된 필드를 통해 외부 서비스와 통신할 수 있습니다.각 계산된 필드는 [식을 위한 SCRIPT 함수](#SCRIPT)를 사용하며 테이블 계산으로 작동합니다.

**중요:** 버전 2026.3.0부터 새로운 Rserve 연결은 기본적으로 TCP 대신 HTTP를 사용합니다.Rserve 연결을 TCP로 계속 구성할 수 있으며 현재 TCP 연결에 대한 사용 중단 날짜는 없지만 향후에는 사용 중단될 _예정_입니다.

사용 중단 후에는 모든 Rserve 연결에 HTTP가 필요합니다.사용 중단 전에 기존 Rserve TCP 연결을 HTTP로 마이그레이션하는 것이 좋습니다.지금 마이그레이션하면 Rserve TCP가 완전히 사용 중단된 후 추가 변경을 수행할 필요가 없습니다.기존 Rserve 연결을 TCP에서 HTTP로 전환하는 방법에 대한 자세한 내용은 다음을 참조하십시오. [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/rserve_tcp_to_http.htm) 또는 Tableau Server 설명서([Windows](https://help.tableau.com/current/server/ko-kr/rserve_tcp_to_http.htm) | [Linux](https://help.tableau.com/current/server-linux/ko-kr/rserve_tcp_to_http.htm))의 TCP에서 HTTP로 Rserve 연결 마이그레이션.

## 분석 확장 프로그램 구성

Tableau는 SCRIPT 함수 집합을 통해 분석 확장 프로그램에 연결하는 것을 지원합니다.SCRIPT 함수를 분석 확장 프로그램에 전달하기 전에 서비스에 대한 연결을 구성해야 합니다.

1. Tableau Desktop에서 도움말 메뉴를 클릭한 다음 설정 및 성능 > 분석 확장 프로그램 연결 관리를 선택합니다.연결하려는 분석 확장 프로그램을 선택합니다.MATLAB 연결은 분석 확장 프로그램 API로 관리됩니다.
    
    ![tabpy, Einstein Discovery, Rserve 및 분석 확장 프로그램 API를 포함하여 가능한 연결 유형의 대화 상자](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/external_analytics_01.png)
2. 분석 서비스를 선택하고 구성합니다.
    
    <table style="width: 100%;"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><span class="uicontrol">Einstein Discovery</span>를 사용하는 경우 사용을 선택합니다.기본 브라우저가 열리고 Salesforce에 대한 연결을 승인할 수 있습니다.연결 후 이 도움말 항목의 <a href="#Einstein" class="xref">Einstein Discovery</a> 섹션으로 이동하여 계속합니다.</td><td>다른 모든 서비스(Tabpy, Matlab 및 Rserve)의 경우 다음 대화 상자 중 하나가 나타납니다.참고로, 버전 2026.3.0부터 Rserve 연결은 기본적으로 HTTP로 설정되지만 이전 TCP를 사용할 수 있는 옵션도 제공됩니다.</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/ko-kr/Img/external_analytics_05.png" alt="Einstein Discovery에 연결하라는 메시지가 있는 대화 상자입니다."></td><td><img src="https://help.tableau.com/current/pro/desktop/ko-kr/Img/external_analytics_04.png" alt="분석 확장 프로그램 연결 관리 양식입니다."></td></tr></tbody></table>
3. 도메인 또는 IP 주소를 사용하여 서버 이름을 입력하거나 선택합니다.
    
    서버가 SSL 암호화를 사용하는 경우 SSL 필요 옵션을 선택합니다.Tableau는 운영 체제 키 저장소에 설치되어 있는 인증서를 읽고 보안 연결을 설정합니다.
    
    참고: TabPy 또는 Rserve에 연결한 경우 Tableau는 PEM 인코딩된 인증서만 지원합니다.
4. 포트를 지정합니다.
    - 포트 6311은 일반 텍스트 Rserve 서버의 기본 포트입니다.
    - 포트 4912는 SSL로 암호화된 Rserve 서버의 기본 포트입니다.
    - 포트 9004는 TabPy의 기본 포트입니다.
5. 연결 테스트를 클릭합니다.
6. 저장을 클릭합니다.

연결을 설정할 수 없는 경우 오류 메시지가 표시됩니다.메시지에서 세부 정보 표시를 클릭하여 서버에서 반환된 진단 정보를 확인합니다.

### 웹 작성에서 분석 확장 프로그램 구성

Tableau Cloud 웹 작성을 사용하는 경우 분석 > 분석 확장 프로그램 > 연결 관리...를 선택합니다.

어떤 유형의 연결을 원하는지 선택한 후, 필요한 연결 정보를 입력합니다.

![Tabpy의 연결 편집 대화 상자](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/analytics-extensions-edit-connection.png)

- Tableau Server의 경우 "분석 확장 프로그램에 대한 연결 구성"([Windows](https://help.tableau.com/current/server/ko-kr/config_r_tabpy.htm) | [Linux](https://help.tableau.com/current/server-linux/ko-kr/config_r_tabpy.htm))을 참조하십시오.

### 웹 작성에서 분석 확장 프로그램 사용

분석 확장 프로그램을 사용하려면 분석 > 분석 확장 프로그램 > 사용자 지정 함수 탐색기...를 선택한 다음 통합 문서에 사용하려는 분석 확장 프로그램을 선택합니다.통합 문서당 하나의 분석 확장 프로그램만 사용할 수 있습니다.

![tabpy 연결이 선택된 상태를 나타내는 분석 확장 프로그램 연결 대화 상자](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/analytics-extensions-choose-connection.png)

## 식을 위한 SCRIPT 함수

분석 확장 프로그램에 식을 전달하고 결과를 구하는 데 일련의 네 가지 SCRIPT 함수 집합을 사용할 수 있습니다.함수는 다음과 같습니다.

- `SCRIPT_BOOL`
- `SCRIPT_INT`
- `SCRIPT_REAL`
- `SCRIPT_STR`

자세한 내용 및 예는 [SCRIPT\_ 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_tablecalculation.htm#SCRIPTfunc)를 참조하십시오.

분석 확장 프로그램에 연결하면 네트워크 오버헤드가 발생하므로 가능하면 개별 행 값이 아니라 모든 데이터를 한 번에 전달하는 것이 가장 효율적일 수 있습니다.셀에 대한 주소 지정을 설정(예를 들어, 뷰에서 필드를 클릭하고 계산 기준 > 셀 선택)하면 Tableau는 비주얼리제이션의 각 마크를 통해 만들어진 행별로 분석 확장 프로그램을 호출합니다.이 경우 데이터의 크기에 따라 개별 호출의 수가 매우 많아질 수 있습니다.

**참고**: 호출을 실행하면 함수에 전달된 행 수와 동일한 수의 행을 포함하는 단일 열이 반환되어야 합니다.

분석 확장 프로그램을 효율적으로 호출하는 가장 쉬운 방법은 테이블 계산 편집으로 이동하고 특정 차원을 선택한 다음 각 차원 옆의 확인란을 선택하여 해당 차원을 주소 지정에 배치하는 것입니다.이렇게 하면 전체 비주얼리제이션에 대한 단일 분석 확장 프로그램 호출이 생성됩니다.선택하지 않은 차원은 분할되고 비주얼리제이션의 각 멤버에 대한 개별 호출이 생성됩니다.비주얼리제이션에 마크가 많은 경우 차원을 선택할 때 자동 업데이트 일시 중지를 선택하여 계산이 올바르게 계산되기 전에 자주 실행되지 않도록 하는 것이 좋을 수 있습니다.

![](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/r_extentions_IMG.png)

## 외부 분석 모델을 직접 쿼리

일련의 함수 4개를 사용하여 분석 확장 프로그램에 배포된 모델을 직접 쿼리할 수 있습니다.이렇게 하면 스크립트 함수에 긴 계산을 쓰지 않아도 됩니다.이 함수를 통칭하여 `MODEL_EXTENSION` 함수라고 하며 위에 언급된 Script 함수와 마찬가지로 4가지 반복이 있습니다.

- `MODEL_EXTENSION_BOOL`
- `MODEL_EXTENSION_INT`
- `MODEL_EXTENSION_REAL`
- `MODEL_EXTENSION_STR`

이 4가지 함수는 반환하는 값에 있어서만 다릅니다.예를 들어 `MODEL_EXTENSION_BOOL` 함수는 부울 값을 반환합니다.MODEL\_EXTENSION 함수를 사용하려면 외부 분석 서비스에 배포된 모델이 있어야 하고 외부 분석 서비스에서 해당 모델에 대한 직접 쿼리를 허용해야 합니다.

참고: 현재는 TabPy 모델만 MODEL\_EXTENSION 함수를 지원합니다.

### MODEL\_EXTENSION 함수의 부분

![](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/r_extentions_IMG_4.png)

**A.**호출하는 모델입니다.모델 이름은 배포된 모델과 일치해야 합니다.  
**B.**모델의 입력입니다.사용하는 모델의 예상 입력을 알아보려면 관리자에게 문의하십시오.  
**C.**Tableau에서 모델로 전달되는 값입니다.

자세한 내용 및 예는 [테이블 계산 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_tablecalculation.htm)를 참조하십시오.

이러한 SCRIPT 함수는 테이블 계산이므로 주소 지정 및 파티션 지정이라는 개념이 적용됩니다.(이러한 개념에 대한 설명은 [기본 사항: 주소 지정 및 파티션 지정](https://help.tableau.com/current/pro/desktop/ko-kr/calculations_tablecalculations.htm#Basics)을 참조하십시오.)Tableau는 파티션마다 한 번씩 분석 확장 프로그램을 호출합니다.즉, 계산의 파티셔닝 대상인 각 차원에 대해 비주얼리제이션에 있는 해당 차원의 각 멤버에 대해 한 번의 호출이 이루어집니다.따라서 파티셔닝이 필요한 경우가 아니면 주소 지정에 차원을 두는 것이 좋습니다.

## TabPy

Python은 범용 프로그래밍에 널리 사용되는 고급 프로그래밍 언어입니다.Python 명령을 분석 확장 프로그램에 전송하는 방식으로, 고객 변동 예측이나 정서 분석 실행과 같은 작업을 수행할 수 있습니다.

TabPy(Tableau Python Server)는 Tableau의 다양한 확장성 옵션 중 하나입니다.TabPy를 설치하려면 이 [GitHub 페이지](https://github.com/tableau/TabPy)를 방문하십시오.Tableau에서 Python의 가능성에 대해 자세히 알아보려면 [Building advanced-analytics applications with TabPy](https://www.tableau.com/ko-kr/about/blog/2017/1/building-advanced-analytics-applications-tabpy-64916)(TabPy를 사용하여 고급 분석 응용 프로그램 작성)를 참조하십시오.

### 배포된 모델을 위한 사용자 지정 함수 탐색기

배포된 모델에는 설명, 인수의 유형, 출력 내용 및 유사한 문서가 포함된 스키마 정보가 포함될 수 있습니다.사용자 지정 함수 탐색기는 해당 스키마를 읽고 모델을 사용하는 사람들에게 특정 시점의 문서를 제공할 수 있습니다.

예를 들어, 배포된 모델 `translateToEnglish`는 다음과 같이 보일 수 있습니다.

"translateToEnglish": {
			"description": "Translates a given input to English",
			"type": "model",
			"version": 2,
			"dependencies": \[\],
			"target": null,
			"creation\_time": 1726765000,
			"last\_modified\_time": 1726777904,
			"schema": "{'input': {'type': 'object', 
				'properties': {'phrase': {'type': 'string', 'description': 'phrase which we would like to translate'}}, 
				'required': \['phrase'\]}, 
				'sample': {'phrase': 'Danke'}, 
				'output': {'type': 'string', 'description': 'translated phrase'}}",
		"is\_public": true

사용자 지정 함수 탐색기는 해당 정보를 표시하고 사용자에게 모델의 용도와 데이터를 가져오기 위해 무엇을 업데이트해야 하는지 정확히 보여줍니다.

![배포된 모델의 설명, 입력, 출력 및 구문을 보여주는 사용자 지정 함수 탐색기](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/custom_function_explorer.png)

#### 사용자 지정 함수 탐색기 사용

현재 구성에 따라 다음 단계 중 일부 또는 전체를 수행해야 할 수 있습니다.

1. TabPy 서버를 배포합니다.자세한 내용은 [GitHub의 TabPy 설명서(영문)](https://github.com/tableau/TabPy/blob/master/docs/tabpy-tools.md#deploying-a-function)를 참조하십시오.
    - **참고**: 사용자 지정 함수 탐색기에는 TabPy 버전 2.12.2 이상이 필요합니다.TabPy 버전을 업데이트하려면 [GitHub 문서](https://github.com/tableau/TabPy/blob/master/docs/server-install.md)를 참조하십시오.
2. 배포된 모델로 Tabpy 서버를 시작합니다.
3. Tableau에서 분석 확장 프로그램 연결을 설정합니다.
    - Tableau Desktop에서: 도움말 메뉴 > 설정 및 성능 > 분석 확장 프로그램 연결 관리…
    - 웹에서: 분석 메뉴 > 분석 확장 프로그램 > 사용자 지정 함수 탐색기
4. **호스트 이름** 및 **포트**를 입력합니다.

데이터 연결이 있는 통합 문서를 사용 중이고 실행 중인 TabPy 인스턴스에 연결된 분석 확장 프로그램이 있으면, 사용자 지정 함수 탐색기를 사용할 수 있습니다.

1. 데이터 원본이 이미 연결된 워크시트에서 분석 메뉴 > 분석 확장 프로그램의 사용자 지정 함수 탐색기(웹의 경우, 분석 > 분석 확장 프로그램 > 사용자 지정 함수 탐색기...)로 이동합니다.
2. 원하는 함수를 선택하고 클립보드로 복사 단추를 클릭합니다.

- `is_public=True` 매개 변수가 있는 모델만 목록에 나타납니다.이 매개 변수는 기본적으로 False로 설정되어 있습니다. `is_public=False`인 모델은 여전히 모델 확장 프로그램 계산으로 사용할 수 있지만 사용자 지정 함수 탐색기에 표시되지 않을 뿐입니다.
- 사용자 지정 함수 탐색기가 비어 있거나 사용하려는 배포된 모델이 누락된 경우 배포된 모델에 대해 `is_public`이 True로 설정되어 있는지 확인합니다.자세한 내용은 [GitHub의 TabPy 설명서(영문)](https://github.com/tableau/TabPy/blob/master/docs/tabpy-tools.md#deploying-a-function)를 참조하십시오.
- 배포된 모델에 스키마가 없으면 사용자 지정 함수 탐색기는 그다지 유용하지 않지만 여전히 **클립보드로 복사** 옵션을 제공합니다.

4. 새 계산을 만들고 함수의 경우 클립보드에 복사한 구문을 붙여 넣습니다.
5. **InputField** 자리 표시자를 모델에서 사용하려는 데이터 원본의 필드로 바꿉니다.
    - 모든 테이블 계산의 경우 입력을 집계해야 한다는 점에 유의하십시오.문자열의 경우 MIN, MAX, ATTR이 가능한 집계입니다.

Einstein Discovery

Einstein Discovery는 기계 학습을 사용하여 인사이트와 예측을 제공하는 Salesforce의 강력한 분석 도구입니다.Einstein Discovery를 사용하려면 추가 비용으로 제공되는 Einstein Analytics Plus 라이선스, Tableau CRM Plus 라이선스 또는 Einstein Predictions 라이선스가 필요합니다.관련 정보는 [액세스 요구 사항](https://help.tableau.com/current/pro/desktop/ko-kr/einstein_discovery_predictions.htm#Requirem)을 참조하십시오.

Einstein Discovery에 대한 자세한 내용은 Salesforce 도움말에서 [Discovery 시작(영문)](http://pages.mail.salesforce.com/gettingstarted/analytics-cloud/einstein-data-discovery/) 및 [Einstein Discovery를 사용한 설명, 예측, 조치 수행(영문)](https://help.salesforce.com/articleView?id=sf.bi_edd.htm&type=5)을 참조하십시오.[Trailhead](https://trailhead.salesforce.com/en/home)의 [Einstein Discovery를 통한 인사이트 확보(영문)](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery) 트레일에서 지식을 넓힐 수도 있습니다.

**참고**: Einstein Discovery in Tableau는 [salesforce.com](https://www.salesforce.com/)에 의해 제공됩니다.해당 약관에 대해서는 [salesforce.com](https://www.salesforce.com/)과의 계약을 참조하십시오.

### Tableau에 Einstein Discovery 모델 통합

Tableau를 Einstein Discovery 분석 확장 프로그램에 연결하면 계산된 필드 및 Tableau 테이블 확장 프로그램에 직접 예측을 내장할 수 있습니다.Salesforce에서 모델 관리자를 사용하여 Tableau 테이블 계산 스크립트를 자동 생성한 다음 이 스크립트를 Tableau 통합 문서에서 사용할 계산된 필드에 붙여 넣습니다.테이블 계산 스크립트는 예측 ID를 호출하고 모델에 필요한 데이터를 전달하여 Salesforce에 배포된 예측 모델에 액세스합니다.

**참고**: 필요한 경우 모델 관리자에서 생성된 스크립트에 추가 매개 변수를 포함하여 테이블 계산 또는 Tableau 테이블 확장 프로그램과 함께 사용할 수 있습니다.자세한 내용은 [모델 관리자에서 생성된 스크립트에 선택적 매개 변수 추가](#OptionalParams)를 참조하십시오.

#### 계산에 예측 내장

1. Einstein Discovery Salesforce 계정을 열고 모델 관리자로 이동합니다.Tableau에 통합할 모델을 선택합니다.모델 탭에서 Edit Settings(설정 편집) > Create Tableau Table Calculation(Tableau 테이블 계산 만들기)를 선택합니다.
    
    !['정시 배송 극대화'라는 모델에 대한 예측 설정이며, Tableau 테이블 계산 만들기 옵션을 보여주기 위해 확장된 상황에 맞는 메뉴가 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/EDpredictions_calcscript_modelmgr.png)
    
    모델 관리자에서 사용하려는 예측 정의의 ID, 모델에 사용된 필드(변수) 및 Tableau의 해당하는 원본 필드가 포함된 스크립트가 생성됩니다.
    
    ![코드 조각이 있는 Tableau 테이블 계산 창입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/EDpredictions_calcscript.png)
2. Copy to Clipboard(클립보드로 복사)를 클릭합니다.
3. Tableau 통합 문서에서 분석 \> 계산된 필드 만들기를 선택한 다음 생성된 스크립트를 계산 에디터에 붙여 넣습니다.
    
    각 ATTR 또는 SUM 함수 안의 필드 이름을 Tableau 데이터의 일치하는 필드 이름으로 바꾼 다음 계산된 필드를 저장합니다.
    
    ![정시 배송을 위한 예측 모델을 정의하는 스크립트를 표시하는 코드 조각입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/EDpredictions_calcfieldscript.png)
    
    다른 모든 Tableau 계산과 마찬가지로 계산을 사용할 수 있습니다.자세한 내용은 아래의 [식을 위한 SCRIPT 함수](#SCRIPT)를 참조하십시오.
    
    스크립트를 실행하면 입력 데이터가 포함된 예측 요청이 Salesforce의 예측 정의로 전송됩니다.Einstein Discovery가 Tableau에 결과를 반환하면 워크시트 또는 대시보드에 결과가 표시됩니다.

#### Tableau 테이블 확장 프로그램에 예측 내장

모델 관리자에서 생성된 스크립트를 사용하여 Tableau 테이블 확장 프로그램을 만들 수도 있습니다.모델 관리자에서 생성된 스크립트를 테이블 확장 프로그램에 사용하려면 중괄호 안에 포함된 스크립트의 SCRIPT\_REAL 부분을 제거하고 요청 본문만 포함합니다.

#### 모델 관리자에서 생성된 스크립트에 선택적 매개 변수 추가

필요한 경우 모델 관리자에서 생성된 스크립트에 추가 매개 변수를 포함할 수 있습니다.이러한 매개 변수는 완전히 선택 사항입니다. 스크립트는 이러한 매개 변수가 있든 없든 상관없이 작동합니다.이 선택적 매개 변수를 계산된 필드 또는 테이블 확장 프로그램과 함께 사용할 수 있습니다.

<table style="width: 100%; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 20%"><col style="width: 30%"><col style="width: 50%"></colgroup><thead><tr><th>선택적 매개 변수</th><th><p>구문</p></th><th>설명</th></tr></thead><tbody><tr><td>maxMiddleValues</td><td><code>"maxMiddleValues": integer</code></td><td><p>응답에서 반환할 최상위 예측자의 수를 지정합니다.</p><p>정수로 설정합니다.</p><p>회귀 및 이진 분류 모델에만 사용할 수 있습니다.</p></td></tr><tr><td>maxPrescriptions</td><td><code>"maxPrescriptions": integer</code></td><td><p>응답에서 반환할 개선 사항의 최대 수를 지정합니다.</p><p>정수로 설정합니다.</p><p>회귀 및 이진 분류 모델에만 사용할 수 있습니다.</p></td></tr><tr><td>showMultiClassProbabilities</td><td><code>"showMultiClassProbabilities": boolean</code></td><td><p>다중 클래스 분류 모델의 확률을 표시할지 여부를 선택합니다.</p><p>true 또는 false로 설정합니다.</p><p>다중 클래스 분류 모델에만 사용할 수 있습니다.</p></td></tr></tbody></table>

다음 예제 스크립트는 이 선택적 매개 변수를 스크립트의 계산된 필드에 사용하는 방법을 보여줍니다.

SCRIPT\_REAL(  
'{ "modelOrPredictionDefinitionId": "1ORB0000000HC3KOAW",  
"columns": \["Postal\_Code", "City", "Ship\_Mode", "Row\_ID", "Profit", "Category", "Sub\_Category", "Order\_Date", 
     "Quantity", "Ship\_Date", "Region", "Sales", "State", "Segment"\],  
"maxMiddleValues": 3,  
"maxPrescriptions": 5,  
"showMultiClassProbabilities": false }',  
SUM(\[Postal Code\]), ATTR(\[City\]), ATTR(\[Ship Mode\]), SUM(\[Row ID\]), SUM(\[Profit\]), ATTR(\[Category\]), ATTR(\[Sub-Category\]), 
     ATTR(\[Order Date\]), SUM(\[Quantity\]), ATTR(\[Ship Date\]), ATTR(\[Region\]), SUM(\[Sales\]), ATTR(\[State\]), ATTR(\[Segment\])  
)

![Tableau 계산에 분석 확장 프로그램으로 추가되어 선택적 매개 변수의 사용을 보여주는 SCRIPT\_REAL 함수와 Einstein Discovery 예측 모델에 대한 스크립트의 예](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/EDpredictions_optionalparams.png)

다음 예제는 이 스크립트를 테이블 확장 프로그램과 함께 사용하는 방법을 보여줍니다.테이블 확장 프로그램의 경우 중괄호의 스크립트만 포함합니다.중괄호 밖에 SCRIPT\_REAL 함수와 특성을 포함하지 마십시오.

{  
"modelOrPredictionDefinitionId": "1ORB0000000HC3KOAW",  
"columns": \["Postal\_Code", "City", "Ship\_Mode", "Row\_ID", "Profit", "Category", "Sub\_Category", "Order\_Date", 
     "Quantity", "Ship\_Date", "Region", "Sales", "State", "Segment"\],  
"maxMiddleValues": 3,  
"maxPrescriptions": 5,  
"showMultiClassProbabilities": false  
}

![Tableau 테이블 확장 프로그램에 추가되어 선택적 매개 변수의 사용을 보여주는 Einstein Discovery 예측 모델에 대한 스크립트의 예](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/EDpredictions_optionalparams_tte_sm.png)

## Rserve

R은 오픈 소스 소프트웨어 프로그래밍 언어이며 통계 컴퓨팅 및 그래픽을 위한 소프트웨어 환경입니다.

**중요:** 버전 2026.3.0부터 새로운 Rserve 연결은 기본적으로 TCP 대신 HTTP를 사용합니다.Rserve 연결을 TCP로 계속 구성할 수 있으며 현재 TCP 연결에 대한 사용 중단 날짜는 없지만 향후에는 사용 중단될 _예정_입니다.

사용 중단 후에는 모든 Rserve 연결에 HTTP가 필요합니다.사용 중단 전에 기존 Rserve TCP 연결을 HTTP로 마이그레이션하는 것이 좋습니다.지금 마이그레이션하면 Rserve TCP가 완전히 사용 중단된 후 추가 변경을 수행할 필요가 없습니다.기존 Rserve 연결을 TCP에서 HTTP로 전환하는 방법에 대한 자세한 내용은 다음을 참조하십시오. [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/rserve_tcp_to_http.htm) 또는 Tableau Server 설명서([Windows](https://help.tableau.com/current/server/ko-kr/rserve_tcp_to_http.htm) | [Linux](https://help.tableau.com/current/server-linux/ko-kr/rserve_tcp_to_http.htm))의 TCP에서 HTTP로 Rserve 연결 마이그레이션.

### Rserve 연결 구현

Tableau Desktop은 일반 텍스트 또는 SSL 암호화 트래픽을 통해 R에 연결할 수 있습니다.사용할 유형에 대한 지침은 시스템 관리자에게 문의하십시오.

### Rserve 분석 확장 프로그램을 위한 중간 인증서 체인

**참고:** 사용자는 Tableau Server를 사용하지 않고도 Tableau Desktop을 Rserve에 연결할 수 있습니다.

Tableau Server를 통해 Rserve 외부 연결에 연결하는 Tableau Desktop 컴퓨터(Windows 및 Mac)에 전체 인증서 체인을 설치해야 합니다. 이 요구 사항은 Rserve가 보안 연결에서 핸드셰이크를 처리하는 방식 때문에 발생합니다.

Tableau Desktop에서 루트 인증서를 가져오는 것으로 충분하지 않으며 전체 인증서 체인을 클라이언트 컴퓨터로 가져와야 합니다.

## MATLAB

MATLAB은 분석 확장 프로그램 API를 통해 연결하여 계산 집약적인 작업을 C, C++ 및 Fortran 같은 기존의 프로그래밍 언어보다 빠르게 수행할 수 있는 상위 수준의 언어입니다.MATLAB은 신호 및 이미지 처리, 통신, 제어 설계, 테스트 및 측정, 금융 모델링 및 분석과 계산 생물학 등 다양한 응용 분야에 사용될 수 있습니다.Tableau에서 작동하도록 MATLAB 서버를 구성하는 방법에 대한 자세한 내용은 [MATLAB 지원](mailto:EISupport_Tableau@mathworks.com)에 문의하십시오.

Tableau에서 MATLAB의 가능성에 대해 자세히 알아보려면 [Put your MATLAB models and algorithms to work in Tableau](https://www.tableau.com/ko-kr/about/blog/2017/8/put-your-matlab-models-and-algorithms-work-tableau-74016)(MATLAB 모델 및 알고리즘을 Tableau에서 작동하게 만들기)를 참조하십시오.

## 분석 확장 프로그램 연결이 필요한 통합 문서 공유

분석 확장 프로그램 기능이 포함된 통합 문서를 다른 컴퓨터에서 다른 Tableau Desktop 복사본을 사용 중인 다른 사용자에게 보내야 할 수도 있습니다.또는 사용자가 분석 확장 프로그램 기능이 포함된 통합 문서를 Tableau Server에서 다운로드할 수 있습니다.다른 사용자와 통합 문서를 공유하는 경우 사용자가 직접 컴퓨터에서 분석 확장 프로그램 연결을 구성해야 합니다.

## 분석 확장 프로그램 연결이 필요한 통합 문서 게시

- Tableau Server의 경우 "분석 확장 프로그램에 대한 연결 구성"([Windows](https://help.tableau.com/current/server/ko-kr/config_r_tabpy.htm) | [Linux](https://help.tableau.com/current/server-linux/ko-kr/config_r_tabpy.htm))을 참조하십시오.

성공적으로 게시되면 통합 문서에 연결할 구성된 분석 확장 프로그램 중 하나를 선택해야 합니다.

![통합 문서에 대한 커넥터가 선택되지 않은 경우 나타나는 경고 메시지입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/R_extentions_IMG_2_500x430.png)

## 이 섹션의 다른 문서