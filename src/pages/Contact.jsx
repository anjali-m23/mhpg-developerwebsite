import React, { useState } from 'react';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        course: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const contactInfo = [
        {
            label: 'Campus Address',
            value: 'Shahganj Road, Syed Ali Pur, Sukkhipur, Jaunpur, Uttar Pradesh 222001',
            style: 'bg-blue-50/80 border-blue-200',
            labelColor: 'text-blue-700',
            dotColor: 'bg-blue-600',
        },
        {
            label: 'Phone Number',
            value: '+91 5452-268500',
            href: 'tel:+915452268500',
            style: 'bg-amber-50/80 border-amber-200',
            labelColor: 'text-amber-700',
            dotColor: 'bg-amber-500',
        },
        {
            label: 'Email Address',
            value: 'infomhpg@gmail.com',
            href: 'mailto:infomhpg@gmail.com',
            style: 'bg-emerald-50/80 border-emerald-200',
            labelColor: 'text-emerald-700',
            dotColor: 'bg-emerald-600',
        },
        {
            label: 'Office Hours',
            value: 'Monday – Saturday: 10:00 AM – 4:00 PM',
            style: 'bg-indigo-50/80 border-indigo-200',
            labelColor: 'text-indigo-700',
            dotColor: 'bg-indigo-600',
        },
    ];

    function handleChange(e) {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    function handleSubmit(e) {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 4000);
        setFormData({ name: '', phone: '', email: '', course: '', message: '' });
    }

    return (
        <section
            id="contact"
            className="py-16 md:py-24 bg-gradient-to-br from-amber-50/40 via-white to-blue-50/50 text-slate-800 border-t border-slate-200/70"
        >
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                
                <div className="mb-12">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-3">
                        <span className="h-2 w-2 rounded-full bg-amber-500"></span>
                        Get In Touch
                    </span>

                    <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
                        Contact{' '}
                        <span className="bg-gradient-to-r from-blue-700 via-indigo-700 to-amber-600 bg-clip-text text-transparent">
                            Mohammad Hasan PG College
                        </span>
                    </h2>
                    <p className="text-slate-600 text-base mt-2 max-w-2xl">
                        Have questions about admissions, courses, or campus facilities? Reach out to our administrative office or visit our campus in Jaunpur.
                    </p>
                </div>

    
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                    {contactInfo.map((item, index) => (
                        <div
                            key={index}
                            className={`rounded-xl border p-4 transition-transform duration-200 hover:-translate-y-0.5 ${item.style}`}
                        >
                            <div className="flex items-center gap-2 mb-1.5">
                                <span className={`h-2 w-2 rounded-full ${item.dotColor}`}></span>
                                <p className={`text-xs font-bold uppercase tracking-wider ${item.labelColor}`}>
                                    {item.label}
                                </p>
                            </div>
                            {item.href ? (
                                <a
                                    href={item.href}
                                    className="text-sm font-semibold text-slate-800 hover:underline block mt-1"
                                >
                                    {item.value}
                                </a>
                            ) : (
                                <p className="text-sm font-medium text-slate-800 leading-snug mt-1">
                                    {item.value}
                                </p>
                            )}
                        </div>
                    ))}
                </div>

    
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

                
                    <div className="lg:col-span-6 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
                        <h3 className="text-xl font-bold text-slate-900 mb-1">
                            Send Us a Message
                        </h3>
                        <p className="text-xs text-slate-500 mb-6">
                            Fill out the form below and our admission cell will contact you shortly.
                        </p>

                        {submitted && (
                            <div className="mb-5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
                                ✓ Thank you! Your message has been received by the college office.
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Full Name *
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                                        Phone Number *
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+91 98765 43210"
                                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                                        Interested Stream
                                    </label>
                                    <select
                                        name="course"
                                        value={formData.course}
                                        onChange={handleChange}
                                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-700 focus:outline-none focus:border-blue-600 focus:bg-white transition"
                                    >                    <option value="">Select Stream</option>
                                        <option value="Arts">Arts (B.A. / M.A.)</option>
                                        <option value="Science">Science (B.Sc. / M.Sc.)</option>
                                        <option value="Commerce">Commerce (B.Com. / M.Com.)</option>
                                        <option value="Education">Education (B.Ed. / D.El.Ed.)</option>
                                        <option value="Computer">Computer Applications (BCA)</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Your Message *
                                </label>
                                <textarea
                                    name="message"
                                    rows="3"
                                    required
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Write your query regarding admission, fees, or documents..."
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 text-white font-semibold text-sm shadow-sm transition duration-200 cursor-pointer"
                            >
                                Submit Enquiry →
                            </button>
                        </form>
                    </div>

                  
{/* Right: Google Map Location */}
<div className="lg:col-span-6 flex flex-col bg-white rounded-2xl p-3 border border-slate-200 shadow-sm">

    <div className="relative w-full h-[450px] rounded-xl overflow-hidden">

        <iframe
            title="Mohammad Hasan PG College Jaunpur Location"
            src="https://www.google.com/maps?q=Mohammad+Hasan+Post+Graduate+College+Jaunpur&output=embed"
            className="w-full h-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
        ></iframe>

    </div>

    <div className="flex items-center justify-between px-2 pt-3 pb-1 text-xs text-slate-600">

        <span>
            Shahganj Road, Sukkhipur, Jaunpur
        </span>

        <a
            href="https://www.google.com/maps/search/?api=1&query=Mohammad+Hasan+Post+Graduate+College+Jaunpur"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-700 hover:text-blue-900 underline underline-offset-2"
        >
            Open in Google Map ↗
        </a>

    </div>
</div>
</div>
            </div>
        </section>
    );
}
