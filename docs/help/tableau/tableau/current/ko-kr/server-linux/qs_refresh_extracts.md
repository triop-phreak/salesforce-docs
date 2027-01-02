---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2fa3fa781af4c7cfdb8d6b549e2d1be7f92ae915041cd229fd7e1c7748d927ae
title: "빠른 시작: 일정에 따른 추출 새로 고침"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/qs_refresh_extracts.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/qs_refresh_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d502f56809d1a777e7f697d17483ca777a0263b60b667176439a311f3dcef1da
description: "Quick start: refresh extracts on a schedule on Tableau Server."
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 빠른 시작: 일정에 따른 추출 새로 고침

게시된 통합 문서가 데이터 추출에 연결하는 경우 반복 일정에 따라 추출을 새로 고치도록 서버를 설정하여 연결된 모든 통합 문서에 항상 최신 데이터가 표시되도록 할 수 있습니다.

새로 고침을 예약하려면 관리자 또는 데이터 소유자 사용 권한이 있어야 합니다.

**참고:** 이 항목은 Tableau Server에 게시된 추출에 적용됩니다. Tableau Cloud의 경우 추출을 새로 고치는 방법은 연결된 기초 데이터에 따라 달라집니다. 자세한 내용은 [데이터를 최신으로 유지](https://help.tableau.com/current/online/ko-kr/to_keep_data_fresh.htm)를 참조하십시오.

## 1\. 서버에서 일정 설정

서버에 로그인하고 일정 페이지로 이동한 다음 **새 일정**을 클릭합니다.

![예약 추출 새로 고침의 목록입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/refresh_extracts1.png)

Tableau에서는 소수의 새로 고침 일정이 제공됩니다. 필요에 따라 추가 일정을 만들 수 있습니다.

## 2\. 예약된 추출 새로 고침 및 실패 이메일 설정

서버 또는 사이트 관리자는 일정을 설정하는 것에 더해, 추출 새로 고침이 실패할 경우 이메일 알림을 전송하도록 설정할 수 있습니다.

설정을 선택한 다음 일반 페이지로 이동합니다.

- 이메일 알림에서 예약된 새로 고침이 실패할 경우 데이터 원본 및 통합 문서 소유자에게 이메일 보내기를 선택합니다.
- 내장된 자격 증명에서 두 확인란을 모두 선택하여 게시자가 자격 증명을 내장하고 추출 새로 고침을 예약할 수 있도록 합니다.
    
    ![이메일 알림과 내장된 자격 증명에 대한 확인란이 있는 일반 설정입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/refresh_extracts2.png)

## 3\. 추출이 포함된 통합 문서 게시

Tableau Desktop에서 **서버** > **통합 문서 게시**를 선택합니다. 아직 서버에 로그인하지 않은 경우 로그인합니다. **Tableau Server에 통합 문서 게시** 대화 상자에서 **예약 및 인증**을 클릭합니다. **추출 일정** 아래에 있는 목록에서 일정을 선택합니다.

![Tableau Server에 통합 문서를 게시하기 위한 양식으로, 새로 고침 일정을 설정하는 옵션이 있습니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/refresh_extracts3.png)

원래 데이터에 인증이 필요한 경우 사용자의 데이터 액세스 방식을 선택해야 합니다.

## 4\. 새로 고침 성능 모니터링

**상태** 페이지에서 **추출용 백그라운드 작업**을 표시하여 예약된 작업을 모니터링할 수 있습니다.

![추출용 백그라운드 작업을 포함한 서버 상태 항목 목록입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/refresh_extracts4.png)