---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 605bd357bb4fc2987cfc9119f0cba8e91f73d15c813abd1cf43015d64362b7a5
title: 저장된 데이터 연결 비밀번호 지우기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/maintenance_clearpw.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b0e4a89ff0991686aea4435377cbd02fbb5dcfbcb3ef6bcef71e7601752dd791
description: Clear saved data connection passwords for all Tableau Server users.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 저장된 데이터 연결 비밀번호 지우기

서버 관리자가 사용자가 데이터 원본 비밀번호를 저장할 수 있도록 설정한 경우 서버 사용자가 여러 위치와 브라우저에서 데이터 원본 비밀번호를 저장할 수 있게 되며, 데이터 원본에 연결할 때마다 자격 증명을 입력할 필요가 없어집니다.

관리자는 모든 Tableau Server 사용자의 데이터 원본 비밀번호를 재설정할 수 있습니다. 이렇게 하면 다음에 사용자가 데이터베이스 인증이 필요한 뷰를 방문할 때 데이터 원본에 강제로 로그인하도록 지정할 수 있습니다. 서버 사용자는 [사용자 기본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/useracct.htm)저장된 데이터 연결 비밀번호를 개인별로 지울 수 있습니다.

### 모든 서버 사용자의 저장된 데이터 연결 비밀번호를 지우려면 다음을 수행합니다.

1. 단일 사이트 서버에서 설정 \> 일반을 클릭합니다. 다중 사이트 서버에서 모든 사이트 관리를 선택한 다음 설정 > 일반을 클릭합니다.
    
    ![Tableau 사이트 설정 페이지의 일반 탭입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/maintenance1a.png)
2. 저장된 자격 증명에서 모든 저장된 자격 증명 지우기를 클릭합니다.
    
    ![저장된 자격 증명을 모두 지우는 단추가 하이라이트된 저장된 자격 증명 설정입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/maintenance5.png)