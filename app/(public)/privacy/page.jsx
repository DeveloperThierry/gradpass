// 'use client'
export default function PrivacyPolicy() {  
    return (
      <main className="min-h-screen bg-gray-50 px-4 py-12 text-gray-800 sm:px-6 lg:px-8">
        <article className="mx-auto max-w-3xl rounded-xl bg-white p-6 shadow-sm sm:p-10">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-gray-500">Last updated: {new Date().getFullYear()}</p>
  
          <div className="mt-8 space-y-8 leading-7">
            <p>
              This Privacy Policy explains how (“we,” “us,” or
              “our”) collects, uses, and shares information when you use
              GradPass. It applies to information collected through our
              website, services, and communications.
            </p>
  
            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                Information We Collect
              </h2>
              <p>Depending on how you use the service, we may collect:</p>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>
                  <strong>Account information:</strong> such as your name, email
                  address, profile image, and account credentials.
                </li>
                <li>
                  <strong>Transaction information:</strong> such as order details,
                  product listings, billing or delivery details, and transaction
                  status. Payment information may be handled by a payment
                  provider.
                </li>
                <li>
                  <strong>Information you provide:</strong> such as messages,
                  reviews, ratings, and information submitted in forms.
                </li>
                <li>
                  <strong>Device and usage information:</strong> such as browser
                  type, device information, pages viewed, and interactions with
                  the service, if collected by our systems or service providers.
                </li>
              </ul>
            </section>
  
            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                How We Use Information
              </h2>
              <p>We may use information to:</p>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>Provide, operate, and maintain the service.</li>
                <li>
                  Manage accounts, stores, listings, orders, and customer support.
                </li>
                <li>
                  Process transactions and send service-related communications.
                </li>
                <li>
                  Help protect the service and investigate suspected misuse.
                </li>
                <li>Meet legal obligations and enforce our terms.</li>
                {/* <li>
                  [Describe any analytics, personalization, or marketing uses that
                  actually apply.]
                </li> */}
              </ul>
            </section>
  
            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                How We Share Information
              </h2>
              <p>
                We may share information with service providers that help us run
                the service, such as hosting, payment processing, authentication,
                email, and customer-support providers. We may also disclose
                information when required by law, to protect rights and safety, or
                as part of a business transfer.
              </p>
              {/* <p className="mt-3">
                [Explain whether and how information is shared between buyers and
                sellers to fulfill orders. Keep this description accurate.]
              </p> */}
            </section>
  
            {/* <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                Cookies and Similar Technologies
              </h2>
              <p>
                [Describe whether the service uses cookies, local storage,
                analytics, or similar technologies, what they are used for, and
                how users can manage them.]
              </p>
            </section> */}
  
            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                Data Retention
              </h2>
              <p>
                We retain information for as long as needed for the purposes
                described in this policy, including providing the service,
                maintaining records, resolving disputes, and meeting legal
                requirements. Actual retention periods depend on the type of
                information and applicable requirements.
              </p>
            </section>
  
            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                Your Choices and Rights
              </h2>
              <p>
                Depending on where you live, you may have rights to request access
                to, correction of, or deletion of certain personal information, or
                to object to or restrict certain processing. To submit a request,
                contact us 
                {/* <a
                  className="text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
                  href="mailto:[privacy-email]"
                >
                  [privacy-email]
                </a> */}
                .
              </p>
              <p className="mt-3">
                You may also be able to update account details in your account
                settings. Some information may need to be retained where required
                by law or for legitimate business purposes.
              </p>
            </section>
  
            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                Security
              </h2>
              <p>
                We use safeguards designed to protect information. No method of
                transmission or storage is completely secure, so we cannot
                guarantee absolute security.
              </p>
            </section>
  
            {/* <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                Children’s Privacy
              </h2>
              <p>
                [State the minimum age for using your service and what you do if
                you learn that information was collected from a child in violation
                of your policy or applicable law.]
              </p>
            </section> */}
  
            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                Changes to This Policy
              </h2>
              <p>
                We may update this policy from time to time. We will post the
                updated version here and revise the “Last updated” date. Where
                required, we will provide additional notice.
              </p>
            </section>
  
            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                Contact Us
              </h2>
              <p>
                For questions or privacy requests, contact us.
                {/* <a
                  className="text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
                  href="mailto:[privacy-email]"
                >
                  [privacy-email]
                </a>
                : */}
              </p>
              {/* <address className="mt-3 not-italic text-gray-600">
                [Business Name]
                <br />
                [Mailing Address]
              </address> */}
            </section>
          </div>
        </article>
      </main>
    );
  }
  