export class Supplier {
  static ProfileDom(profileInfo) {
    return `
    <div class="max-w-5xl w-full bg-white rounded-xl shadow-lg overflow-hidden">

      <!-- Header -->
      <div class="bg-indigo-600 p-6 flex items-center gap-6">
        <img
          src="${profileInfo.image}"
          alt="User"
          class="w-24 h-24 rounded-full border-4 border-white"
        />
        <div class="text-white">
          <h1 class="text-2xl font-bold">
            ${profileInfo.firstName} ${profileInfo.lastName}
          </h1>
          <p class="text-sm opacity-90">
            @${profileInfo.username} · ${profileInfo.role}
          </p>
          <p class="text-sm">${profileInfo.email}</p>
        </div>
      <button type="button" id="backToDash"  class="text-white
        border border-transparent hover:bg-success-strong focus:ring-4 focus:ring-success-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">Back </button>
      </div>

  <!-- Content -->
  <div class="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">

    <!-- Personal Info -->
    <div class="border rounded-lg p-4">
      <h2 class="font-semibold text-lg mb-3">Personal Information</h2>
      <ul class="space-y-2 text-sm">
        <li><strong>Age:</strong> ${profileInfo.age}</li>
        <li><strong>Gender:</strong> ${profileInfo.gender}</li>
        <li><strong>Birth Date:</strong> ${profileInfo.birthDate}</li>
        <li><strong>Blood Group:</strong> ${profileInfo.bloodGroup}</li>
        <li><strong>Height:</strong> ${profileInfo.height} cm</li>
        <li><strong>Weight:</strong> ${profileInfo.weight} kg</li>
        <li><strong>Eye Color:</strong> ${profileInfo.eyeColor}</li>
        <li>
          <strong>Hair:</strong>
          ${profileInfo.hair.color}, ${profileInfo.hair.type}
        </li>
      </ul>
    </div>

    <!-- Contact Info -->
    <div class="border rounded-lg p-4">
      <h2 class="font-semibold text-lg mb-3">Contact Information</h2>
      <ul class="space-y-2 text-sm">
        <li><strong>Phone:</strong> ${profileInfo.phone}</li>
        <li><strong>IP:</strong> ${profileInfo.ip}</li>
        <li><strong>MAC:</strong> ${profileInfo.macAddress}</li>
        <li><strong>User Agent:</strong> ${profileInfo.userAgent}</li>
      </ul>
    </div>

    <!-- Address -->
    <div class="border rounded-lg p-4">
      <h2 class="font-semibold text-lg mb-3">Address</h2>
      <p class="text-sm leading-relaxed">
        ${profileInfo.address.address}<br />
        ${profileInfo.address.city},
        ${profileInfo.address.state}
        (${profileInfo.address.stateCode})<br />
        ${profileInfo.address.country} - ${profileInfo.address.postalCode}
      </p>
      <p class="text-sm mt-2">
        <strong>Coordinates:</strong>
        ${profileInfo.address.coordinates.lat},
        ${profileInfo.address.coordinates.lng}
      </p>
    </div>

    <!-- Company -->
    <div class="border rounded-lg p-4">
      <h2 class="font-semibold text-lg mb-3">Company</h2>
      <ul class="space-y-2 text-sm">
        <li><strong>Name:</strong> ${profileInfo.company.name}</li>
        <li><strong>Department:</strong> ${profileInfo.company.department}</li>
        <li><strong>Title:</strong> ${profileInfo.company.title}</li>
        <li>
          <strong>Office:</strong>
          ${profileInfo.company.address.address},
          ${profileInfo.company.address.city},
          ${profileInfo.company.address.stateCode}
        </li>
      </ul>
    </div>

    <!-- Bank Info -->
    <div class="border rounded-lg p-4">
      <h2 class="font-semibold text-lg mb-3">Bank Details</h2>
      <ul class="space-y-2 text-sm">
        <li><strong>Card Type:</strong> ${profileInfo.bank.cardType}</li>
        <li>
          <strong>Card Number:</strong>
          **** **** **** ${profileInfo.bank.cardNumber.slice(-4)}
        </li>
        <li><strong>Expire:</strong> ${profileInfo.bank.cardExpire}</li>
        <li><strong>Currency:</strong> ${profileInfo.bank.currency}</li>
        <li><strong>IBAN:</strong> ${profileInfo.bank.iban}</li>
      </ul>
    </div>

    <!-- Crypto -->
    <div class="border rounded-lg p-4">
      <h2 class="font-semibold text-lg mb-3">Crypto Wallet</h2>
      <ul class="space-y-2 text-sm">
        <li><strong>Coin:</strong> ${profileInfo.crypto.coin}</li>
        <li><strong>Network:</strong> ${profileInfo.crypto.network}</li>
        <li class="break-all">
          <strong>Wallet:</strong> ${profileInfo.crypto.wallet}
        </li>
      </ul>
    </div>

  </div>
</div>
    `;
  }

  static ProfileDomSkeletion() {
    return `<div class="max-w-5xl w-full bg-white rounded-xl shadow-lg overflow-hidden animate-pulse">

  <!-- Header Skeleton -->
  <div class="bg-indigo-600 p-6 flex items-center gap-6">
    <div class="w-24 h-24 rounded-full bg-indigo-400"></div>
    <div class="flex-1 space-y-3">
      <div class="h-6 bg-indigo-400 rounded w-1/3"></div>
      <div class="h-4 bg-indigo-300 rounded w-1/4"></div>
      <div class="h-4 bg-indigo-300 rounded w-1/2"></div>
    </div>
  </div>

  <!-- Content Skeleton -->
  <div class="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">

    <!-- Card Skeleton -->
    <div class="border rounded-lg p-4 space-y-3">
      <div class="h-5 bg-gray-300 rounded w-1/3"></div>
      <div class="h-4 bg-gray-200 rounded"></div>
      <div class="h-4 bg-gray-200 rounded"></div>
      <div class="h-4 bg-gray-200 rounded w-5/6"></div>
      <div class="h-4 bg-gray-200 rounded w-2/3"></div>
    </div>

    <div class="border rounded-lg p-4 space-y-3">
      <div class="h-5 bg-gray-300 rounded w-1/3"></div>
      <div class="h-4 bg-gray-200 rounded"></div>
      <div class="h-4 bg-gray-200 rounded"></div>
      <div class="h-4 bg-gray-200 rounded w-4/5"></div>
    </div>

    <div class="border rounded-lg p-4 space-y-3">
      <div class="h-5 bg-gray-300 rounded w-1/3"></div>
      <div class="h-4 bg-gray-200 rounded w-5/6"></div>
      <div class="h-4 bg-gray-200 rounded w-4/6"></div>
    </div>

    <div class="border rounded-lg p-4 space-y-3">
      <div class="h-5 bg-gray-300 rounded w-1/3"></div>
      <div class="h-4 bg-gray-200 rounded"></div>
      <div class="h-4 bg-gray-200 rounded w-5/6"></div>
      <div class="h-4 bg-gray-200 rounded w-4/6"></div>
    </div>

    <div class="border rounded-lg p-4 space-y-3">
      <div class="h-5 bg-gray-300 rounded w-1/3"></div>
      <div class="h-4 bg-gray-200 rounded"></div>
      <div class="h-4 bg-gray-200 rounded w-3/4"></div>
      <div class="h-4 bg-gray-200 rounded w-2/3"></div>
    </div>

    <div class="border rounded-lg p-4 space-y-3">
      <div class="h-5 bg-gray-300 rounded w-1/3"></div>
      <div class="h-4 bg-gray-200 rounded"></div>
      <div class="h-4 bg-gray-200 rounded w-5/6"></div>
    </div>

  </div>
</div>
`;
  }
}
