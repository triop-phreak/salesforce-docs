---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a923304272930f5f2f2dcf975240e10bcfdeb69f36e8855bad0a510fbcbda0f5
title: 서버 사용량 데이터
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/usage_data_server.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/usage_data_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5caabdcfd4aa3a5eb660f7f11606d5803c6d48e85e1e5a81db5540d47c9cfb9f
description: Control whether Tableau Server usage data is sent to Tableau.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 서버 사용량 데이터

Tableau Server 관리자는 Tableau Server의 사용량 데이터를 Tableau로 보낼지 여부를 제어할 수 있습니다. 이 옵션은 기본적으로 사용되며 Tableau Server의 초기 설치 시 또는 설치 후에 TSM 웹 UI 또는 명령줄을 사용하여 해제할 수 있습니다. 이 사용량 데이터에 대한 자세한 내용은 [Tableau 제품 사용량 데이터](http://tableau.com/derived-data)를 참조하십시오.

제품 사용량 데이터 외에도 Tableau 제품은 기본 제품 데이터를 Tableau로 전송합니다. 이 데이터는 제품 사용량 데이터 전송 사용 여부와 관계없이 전송됩니다. 기본 제품 데이터 전송을 개별적으로 사용하지 않도록 설정할 수 있습니다. 자세한 내용은 [기본 제품 데이터](https://help.tableau.com/current/server-linux/ko-kr/usage_data_basic_product_data.htm)를 참조하십시오.

## 사용량 데이터 공유 해제

Tableau Server를 설치할 때 또는 설치 후 언제든지 사용량 데이터 공유를 해제할 수 있습니다.

### 설치할 때 사용량 데이터 공유 해제

Tableau Server를 설치할 때 사용량 데이터를 Tableau와 공유하지 않으려면 서버 초기 구성 중에 이 옵션을 선택 취소합니다. 자세한 내용은 [제품 사용량 데이터](https://help.tableau.com/current/server-linux/ko-kr/config_general.htm#product_data)를 참조하십시오.

### 설치 후에 사용량 데이터 공유 해제

1. 브라우저에서 TSM을 엽니다.
    
    https://<tsm-computer-name>:8850. 자세한 내용은 [Tableau 서비스 관리자 웹 UI에 로그인](https://help.tableau.com/current/server-linux/ko-kr/sign_in_tsm.htm)을 참조하십시오.
2. Maintenance(유지 관리) 탭을 클릭합니다.
3. Other Maintenance Tasks(기타 유지 관리 작업)의 Server Usage Data(서버 사용량 데이터)에서 Send usage data to improve Tableau features(Tableau 기능 개선을 위한 사용량 데이터 전송)를 선택 취소합니다.
    
    ![기능 사용에 대한 정보를 수집할 수 있는 사용 권한을 요청하는 제품 사용량 데이터 메시지입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/tsm-ui-server-usage.png)
4. 작업을 마쳤으면 보류 중인 변경 내용을 클릭한 다음 변경 내용 적용 및 다시 시작을 클릭합니다.

제품 사용량 데이터를 공유하지 않으려면 다음 tsm configuration 명령을 사용하여 옵션을 해제합니다.

tsm configuration set -k shareproductusagedata.enabled -v false

tsm pending-changes apply

보류 중인 변경 내용을 적용하려면 서버를 다시 시작해야 하는 경우 `pending-changes apply` 명령은 서버가 다시 시작됨을 알리는 메시지를 표시합니다. 서버가 중지된 경우에도 이 메시지가 표시되지만 이 경우 다시 시작은 없습니다. `--ignore-prompt` 옵션을 사용하여 이 메시지를 표시하지 않을 수 있지만 다시 시작 동작은 변경되지 않습니다. 변경 내용을 적용해도 다시 시작할 필요가 없는 경우 메시지 없이 변경 내용이 적용됩니다. 자세한 내용은 [tsm pending-changes apply](https://help.tableau.com/current/server-linux/ko-kr/cli_pending-changes.htm#pending-changes-apply)를 참조하십시오.

## 이 섹션의 다른 문서