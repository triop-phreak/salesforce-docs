---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6172f0d30c9864fa069e760a59628eeaa3ec33a3aa9f685fed5ae62861bec7f4
title: 기본 제품 데이터
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/desktopdeploy/usage_data_basic_product_data.md
canonical_url: https://help.tableau.com/current/desktopdeploy/ko-kr/usage_data_basic_product_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b269da5a2e322a7d3538de5fcd40bed8b1c97c3e48f06501d70ab3c8a2c7d4b6
description: Understand and disable sharing of Basic Product Data with Tableau.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 기본 제품 데이터

기본적으로 Tableau 제품은 Tableau에 사용량 데이터를 전송하며, Tableau는 이 데이터를 이용해 고객이 소프트웨어를 사용하는 방법을 이해하고 성공적인 사용과 해결이 필요한 문제가 발생하는 상황에 대한 통찰력을 얻을 수 있습니다. 예를 들어 이 데이터는 업그레이드가 공통적으로 실패하는 상황을 파악하고 이러한 문제를 해결하기 위해 제품을 변경하거나, 사용자 기반에서 Tableau Server의 특정 버전에 적용되는 보안 문제에 대해 알려야 하는 사용자를 식별하는 데 사용될 수 있습니다. 설치 시 또는 나중에 이 데이터 전송을 사용하지 않도록 설정할 수 있습니다. 이 작업을 수행하는 방법에 대한 자세한 내용은 [Tableau Desktop](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_setting_changes.htm#usage) 또는 [Tableau Server](https://help.tableau.com/current/server/ko-kr/usage_data_server.htm) 지침을 참조하십시오.

제품 사용 현황 데이터 전송을 사용하지 않도록 설정하더라도 특정 기본 제품 데이터가 Tableau로 전송됩니다. 이러한 기본 제품 데이터에는 실행 중인 제품 또는 프로세스, 시작된 시간, 실행 중인 운영 체제, 라이선스 정보, 데이터를 전송한 컴퓨터 또는 컴퓨터 클러스터(고유한 가명화 식별자 사용), 제품이 제품 사용량 데이터를 전송하도록 구성되었는지 여부를 포함하여 제품 및 해당 프로세스에 대한 정보가 포함됩니다.

**prod.telemetry.tableausoftware.com**으로 전송되는 트래픽을 차단하여 컴퓨터 수준 또는 엔터프라이즈 수준에서 기본 제품 데이터 전송을 사용하지 않도록 설정할 수 있습니다.

## 개별 컴퓨터에서 기본 제품 데이터 공유 사용 안 함

**중요:** 이 절차에는 로컬 `hosts` 파일 수정이 포함됩니다. 이 파일의 용도를 모르는 경우 변경해서는 안 됩니다. 파일 변경의 의미를 이해하고 파일 변경 방법을 알고 있으며 안전을 위해 파일을 백업 한 경우에만 이 변경을 수행해야 합니다.

`hosts` 파일을 수정하면 컴퓨터의 네트워크 동작이 변경됩니다. `hosts` 파일 수정에 대한 자세한 지침은 Microsoft, Apple 또는 Linux 배포판과 같은 운영 체제 공급자가 제공합니다.

1. 기존 hosts 파일의 복사본을 만들어 Tableau 컴퓨터가 아닌 컴퓨터에 저장합니다. 이것은 변경 사항을 되돌려야 하는 경우에 대비한 백업입니다. 백업 복사본을 만들기 전에는 파일 수정을 시작하지 마십시오.
2. 다음 줄을 포함하도록 컴퓨터의 `hosts` 파일을 수정합니다.

\# Stops sending Product Usage to Tableau (prod.telemetry.tableausoftware.com).
# Learn more here: http:\\\\tableau.com\\derived-data
127.0.0.1    prod.telemetry.tableausoftware.com

첫 번째와 두 번째 줄은 주석으로, 세 번째 줄을 설명합니다.

세 번째 줄은 `prod.telemetry.tableausoftware.com`(`http://prod.telemetry.tableausoftware.com/`)에 대한 모든 트래픽을 내부 호스트 루프백 주소로 전송하여 로컬 컴퓨터에서 나가는 것을 방지합니다. 데이터는 컴퓨터 외부로 전송되지 않습니다.

## 엔터프라이즈 수준에서 기본 제품 데이터 공유 사용 안 함

엔터프라이즈 수준에서 기본 제품 데이터 전송을 사용하지 않으려면 `prod.telemetry.tableausoftware.com`으로의 아웃바운드 트래픽을 방지하도록 네트워크 방화벽을 수정합니다.

이 도메인은 Tableau에서 프로세스 시작 및 종료에 대한 기본 제품 데이터를 받는 데 사용됩니다. 또한 보다 일반적인 제품 사용량 데이터에도 사용됩니다. 이 도메인에 대한 트래픽을 차단하면 두 종류의 데이터가 모두 전송되지 않습니다.

이 도메인에 대한 트래픽은 포트 80(제품 데이터 클라이언트의 초기 등록용 포트) 및 포트 443(모든 후속 트래픽용 포트)에서 발생합니다. 제품 데이터가 전송되지 않도록 완전히 차단하려면 이 도메인에 대한 모든 트래픽을 차단합니다.

네트워크 방화벽을 구성하는 방법에 대한 자세한 내용은 공급업체 또는 내부 IT 부서에 문의하십시오. Tableau는 이러한 지침을 제공할 수 없습니다.