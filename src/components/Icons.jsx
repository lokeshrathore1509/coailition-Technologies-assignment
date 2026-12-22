import React from 'react';

export function TechCareLogo({ className = '' }) {
  return (
    <svg
      className={className}
      width="44"
      height="44"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M16.5 6L8 12.2V26.8L16.5 33V6Z"
        fill="#01F0D0"
      />
      <path
        d="M16.5 16.5L32.5 24L16.5 31.5V16.5Z"
        fill="#007BC7"
      />
      <path
        d="M16.5 31.5L26 36.2L16.5 42V31.5Z"
        fill="#072635"
      />
      <path
        d="M16.5 6L26 11.8L16.5 16.5V6Z"
        fill="#0BD4C6"
      />
    </svg>
  );
}

export function OverviewIcon() {
  return (
    <svg width="16" height="17" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M2.25 7.5L9 2.25L15.75 7.5V15.75C15.75 16.1478 15.592 16.5294 15.3107 16.8107C15.0294 17.092 14.6478 17.25 14.25 17.25H3.75C3.35218 17.25 2.97064 17.092 2.68934 16.8107C2.40804 16.5294 2.25 16.1478 2.25 15.75V7.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.75 17.25V9.75H11.25V17.25"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PatientsIcon() {
  return (
    <svg width="20" height="17" viewBox="0 0 22 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M14.5 15.75V14.25C14.5 13.4544 14.1839 12.6913 13.6213 12.1287C13.0587 11.5661 12.2956 11.25 11.5 11.25H4.75C3.95435 11.25 3.19129 11.5661 2.62868 12.1287C2.06607 12.6913 1.75 13.4544 1.75 14.25V15.75"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="8.125" cy="5.625" r="3" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M19.75 15.75V14.25C19.7495 13.5853 19.5283 12.9396 19.1211 12.4142C18.7139 11.8889 18.1437 11.5137 17.5 11.3475"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 2.7225C15.1456 2.88773 15.7178 3.26302 16.1262 3.78923C16.5347 4.31544 16.7564 4.96263 16.7564 5.62875C16.7564 6.29487 16.5347 6.94206 16.1262 7.46827C15.7178 7.99448 15.1456 8.36977 14.5 8.535"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ScheduleIcon() {
  return (
    <svg width="16" height="17" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="2.25" y="3.5" width="13.5" height="13.5" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 2V5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M6 2V5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M2.25 8H15.75" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function MessageIcon() {
  return (
    <svg width="18" height="17" viewBox="0 0 19 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M16.25 11.75C16.25 12.1478 16.092 12.5294 15.8107 12.8107C15.5294 13.092 15.1478 13.25 14.75 13.25H5.75L2.75 16.25V4.25C2.75 3.85218 2.90804 3.47064 3.18934 3.18934C3.47064 2.90804 3.85218 2.75 4.25 2.75H14.75C15.1478 2.75 15.5294 2.90804 15.8107 3.18934C16.092 3.47064 16.25 3.85218 16.25 4.25V11.75Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TransactionsIcon() {
  return (
    <svg width="19" height="16" viewBox="0 0 20 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="1.5" y="1.75" width="17" height="12.5" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M1.5 6.25H18.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5 10.25H8.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function SettingsIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="10" cy="10" r="2.75" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M16.1667 12.25C16.0405 12.5364 16.0258 12.8599 16.1257 13.1566C16.2255 13.4533 16.4328 13.7019 16.7067 13.8533L16.7583 13.8833C17.0719 14.0642 17.3264 14.3315 17.4959 14.6579C17.6654 14.9844 17.7438 15.3579 17.7231 15.7405C17.7024 16.1232 17.5834 16.491 17.3782 16.8065C17.1731 17.122 16.8891 17.3739 16.555 17.5367C16.2209 17.6995 15.8487 17.7676 15.4762 17.7341C15.1037 17.7006 14.7443 17.5667 14.4342 17.3458L14.3833 17.3167C14.1112 17.1525 13.7924 17.0815 13.477 17.1149C13.1616 17.1483 12.8669 17.2842 12.6392 17.5017C12.4267 17.7167 12.2833 17.9917 12.225 18.2917L12.2083 18.375C12.1422 18.7383 11.9506 19.0674 11.667 19.3046C11.3833 19.5418 11.0256 19.6721 10.6562 19.6729C10.2869 19.6738 9.92853 19.545 9.64385 19.3091C9.35916 19.0731 9.16617 18.7449 9.09833 18.3817L9.08333 18.3083C9.02096 17.9927 8.86725 17.7026 8.64167 17.475C8.4126 17.2591 8.1173 17.1243 7.80172 17.0916C7.48615 17.0589 7.16787 17.1301 6.89667 17.2942L6.83333 17.3333C6.51946 17.5234 6.15398 17.6114 5.78666 17.5855C5.41933 17.5597 5.06808 17.4212 4.78102 17.189C4.49396 16.9569 4.28527 16.6426 4.18332 16.289C4.08136 15.9355 4.09115 15.5599 4.21138 15.2124C4.3316 14.8648 4.55635 14.5621 4.85483 14.345C5.1533 14.1279 5.51087 14.0069 5.87917 13.9983"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 2.5C10.9 2.5 11.4 3.1 11.6 3.7C11.9 4.5 12.8 4.9 13.5 4.5C14.1 4.2 14.9 4.3 15.4 4.8C15.9 5.3 16 6.1 15.7 6.7C15.3 7.4 15.7 8.3 16.5 8.6C17.1 8.8 17.5 9.3 17.5 10.1"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <path
        d="M3.83333 12.25C3.9595 12.5364 3.97422 12.8599 3.87434 13.1566C3.77447 13.4533 3.56717 13.7019 3.29333 13.8533M10 2.5C9.1 2.5 8.6 3.1 8.4 3.7C8.1 4.5 7.2 4.9 6.5 4.5C5.9 4.2 5.1 4.3 4.6 4.8C4.1 5.3 4 6.1 4.3 6.7C4.7 7.4 4.3 8.3 3.5 8.6C2.9 8.8 2.5 9.3 2.5 10.1C2.5 10.9 3.1 11.4 3.7 11.6"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MoreVerticalIcon() {
  return (
    <svg width="4" height="18" viewBox="0 0 4 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="2" cy="2.5" r="1.6" fill="currentColor" />
      <circle cx="2" cy="9" r="1.6" fill="currentColor" />
      <circle cx="2" cy="15.5" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function MoreHorizontalIcon() {
  return (
    <svg width="18" height="4" viewBox="0 0 18 4" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="2.5" cy="2" r="1.5" fill="currentColor" />
      <circle cx="9" cy="2" r="1.5" fill="currentColor" />
      <circle cx="15.5" cy="2" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12.25 12.25L16 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function ChevronDownIcon() {
  return (
    <svg width="11" height="7" viewBox="0 0 11 7" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M1 1.25L5.5 5.5L10 1.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpIcon() {
  return (
    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M5 0.5L9.5 5.5H0.5L5 0.5Z" fill="currentColor" />
    </svg>
  );
}

export function ArrowDownIcon() {
  return (
    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M5 5.5L0.5 0.5H9.5L5 5.5Z" fill="currentColor" />
    </svg>
  );
}

export function CalendarIcon() {
  return (
    <svg width="16" height="17" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="2.25" y="3.5" width="13.5" height="13.5" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 2V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M6 2V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M2.25 8H15.75" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function FemaleIcon() {
  return (
    <svg width="14" height="18" viewBox="0 0 14 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="7" cy="6.25" r="4.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 10.75V16.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M4.5 14H9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M15.75 12.69V14.94C15.7509 15.1489 15.7081 15.3556 15.6244 15.547C15.5407 15.7384 15.4179 15.9102 15.264 16.0514C15.1101 16.1926 14.9284 16.3001 14.7305 16.367C14.5327 16.4339 14.323 16.4588 14.115 16.44C11.8071 16.1892 9.59025 15.4006 7.6425 14.1375C5.83037 12.986 4.29402 11.4496 3.1425 9.6375C1.87498 7.6809 1.08618 5.45325 0.84 3.135C0.821257 2.9276 0.845906 2.71857 0.912375 2.52122C0.978844 2.32387 1.08568 2.14252 1.22607 1.98872C1.36647 1.83492 1.53735 1.71203 1.72784 1.62789C1.91833 1.54375 2.12425 1.5002 2.3325 1.5H4.5825C4.94648 1.49642 5.29934 1.62531 5.57532 1.86265C5.8513 2.09999 6.03156 2.42959 6.0825 2.79C6.17747 3.51005 6.35359 4.21705 6.6075 4.8975C6.70841 5.16594 6.73025 5.45769 6.67043 5.73816C6.61061 6.01863 6.47165 6.27608 6.27 6.48L5.3175 7.4325C6.38517 9.31016 7.93984 10.8648 9.8175 11.9325L10.77 10.98C10.9739 10.7784 11.2314 10.6394 11.5118 10.5796C11.7923 10.5198 12.0841 10.5416 12.3525 10.6425C13.033 10.8964 13.7399 11.0725 14.46 11.1675C14.8243 11.2189 15.1571 11.4024 15.3949 11.6831C15.6328 11.9638 15.7591 12.3222 15.75 12.69Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function InsuranceIcon() {
  return (
    <svg width="16" height="18" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M9 1.75L2.25 4.75V9.25C2.25 13.4125 5.13 17.305 9 18.25C12.87 17.305 15.75 13.4125 15.75 9.25V4.75L9 1.75Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 9.75L8.25 11.5L11.75 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M17.5 12.5V15.8333C17.5 16.2754 17.3244 16.6993 17.0118 17.0118C16.6993 17.3244 16.2754 17.5 15.8333 17.5H4.16667C3.72464 17.5 3.30072 17.3244 2.98816 17.0118C2.67559 16.6993 2.5 16.2754 2.5 15.8333V12.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M5.83334 8.33333L10 12.5L14.1667 8.33333" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 12.5V2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function RespiratoryIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M32 10V28M32 28L25 34M32 28L39 34"
        stroke="#072635"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27 22C21 20 13 24.5 12 37C11.4 44.5 14 50 19.5 50C24 50 28 47.5 28 42V25C28 23.3 27.6 22.3 27 22Z"
        fill="#82D1F5"
        stroke="#072635"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M37 22C43 20 51 24.5 52 37C52.6 44.5 50 50 44.5 50C40 50 36 47.5 36 42V25C36 23.3 36.4 22.3 37 22Z"
        fill="#82D1F5"
        stroke="#072635"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M19 31C17 34 16 39 16.5 44" stroke="#E0F3FA" strokeWidth="2" strokeLinecap="round" />
      <path d="M45 31C47 34 48 39 47.5 44" stroke="#E0F3FA" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function TemperatureIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M29 14C29 11.7909 30.7909 10 33 10C35.2091 10 37 11.7909 37 14V37.65C39.4 39.2 41 41.9 41 45C41 49.4183 37.4183 53 33 53C28.5817 53 25 49.4183 25 45C25 41.9 26.6 39.2 29 37.65V14Z"
        fill="#FFF5F6"
        stroke="#072635"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="33" cy="45" r="5" fill="#F06A7B" />
      <path d="M33 21V42" stroke="#F06A7B" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M41 18H46M41 24H44.5M41 30H46" stroke="#072635" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function HeartRateIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M32 51C32 51 12 39.5 12 24.5C12 18.1487 17.1487 13 23.5 13C27.2 13 30.5 14.8 32 17.6C33.5 14.8 36.8 13 40.5 13C46.8513 13 52 18.1487 52 24.5C52 39.5 32 51 32 51Z"
        fill="#F87185"
        stroke="#072635"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M15 30H24L27.5 23L31.5 36.5L35.5 26.5L38.5 30H49"
        stroke="#072635"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
