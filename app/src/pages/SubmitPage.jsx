import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import useLocalStorage from '../hooks/useLocalStorage';

export default function SubmitPage() {
  const navigate = useNavigate();
  const [submissions, setSubmissions] = useLocalStorage('streetart-submissions', []);
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    title: '',
    author: '',
    description: '',
    city: '',
    lat: '',
    lng: '',
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [imageData, setImageData] = useState(null);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setImageData(reader.result);
      };
      reader.readAsDataURL(file);
      if (errors.image) {
        setErrors((prev) => ({ ...prev, image: null }));
      }
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = 'Назва обов\'язкова';
    if (!form.author.trim()) newErrors.author = 'Автор обов\'язковий';
    if (!form.description.trim()) newErrors.description = 'Опис обов\'язковий';
    if (!form.city.trim()) newErrors.city = 'Місто обов\'язкове';
    if (!imageData) newErrors.image = 'Фото обов\'язкове';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const newArtwork = {
      id: `sub-${Date.now()}`,
      title: form.title,
      author: form.author,
      description: form.description,
      city: form.city,
      image: imageData,
      lat: parseFloat(form.lat) || 0,
      lng: parseFloat(form.lng) || 0,
      medium: 'Mixed Media',
      year: new Date().getFullYear().toString(),
      status: 'voting',
      views: '0',
      votesUp: 0,
      votesDown: 0,
      avatar: 'https://zefirka.club/uploads/posts/2023-01/1673278327_1-zefirka-club-p-serii-chelovek-na-avu-1.png',
    };

    setSubmissions([...submissions, newArtwork]);
    navigate('/voting');
  };

  return (
    <div className="flex-grow flex items-center justify-center py-16 px-6 relative z-10">
      {/* Background glows */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-accent-purple rounded-full mix-blend-screen blur-[100px] opacity-20 pointer-events-none"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent-pink rounded-full mix-blend-screen blur-[120px] opacity-10 pointer-events-none"></div>

      <div className="w-full max-w-[640px]">
        {/* Page header */}
        <div className="text-center mb-10 relative">
          <h1 className="font-bebas text-5xl md:text-[48px] text-white tracking-wide mb-2">ДОДАТИ НОВУ РОБОТУ</h1>
          <div className="h-1 w-24 bg-accent-pink mx-auto shadow-[0_0_10px_rgba(233,69,96,0.8)]"></div>
        </div>

        {/* Form Card */}
        <div className="glass-card rounded-[12px] p-8 md:p-[32px] shadow-[0_8px_32px_rgba(0,0,0,0.5)] border border-surface/50 relative overflow-hidden">
          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent-purple opacity-50"></div>
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-accent-purple opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-accent-purple opacity-50"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent-purple opacity-50"></div>

          <form className="flex flex-col gap-[20px]" onSubmit={handleSubmit}>
            {/* Artwork Title */}
            <div className="flex flex-col gap-2">
              <label htmlFor="title" className="font-inter text-[13px] uppercase text-text-muted tracking-[0.5px] font-medium">
                Назва роботи
              </label>
              <input
                type="text"
                id="title"
                name="title"
                placeholder="напр. Мурал на Подолі"
                value={form.title}
                onChange={handleChange}
                className={`w-full bg-primary border ${errors.title ? 'border-status-danger' : 'border-accent-purple'} rounded-[4px] px-4 py-3 font-inter text-[15px] text-white placeholder-text-muted outline-none transition-all duration-300 focus:border-accent-pink input-glow`}
              />
              {errors.title && <span className="text-status-danger text-xs">{errors.title}</span>}
            </div>

            {/* Author */}
            <div className="flex flex-col gap-2">
              <label htmlFor="author" className="font-inter text-[13px] uppercase text-text-muted tracking-[0.5px] font-medium">
                Автор / псевдонім
              </label>
              <input
                type="text"
                id="author"
                name="author"
                placeholder="Невідомий або імʼя автора"
                value={form.author}
                onChange={handleChange}
                className={`w-full bg-primary border ${errors.author ? 'border-status-danger' : 'border-accent-purple'} rounded-[4px] px-4 py-3 font-inter text-[15px] text-white placeholder-text-muted outline-none transition-all duration-300 focus:border-accent-pink input-glow`}
              />
              {errors.author && <span className="text-status-danger text-xs">{errors.author}</span>}
            </div>

            {/* Description */}
            <div className="flex flex-col gap-2">
              <label htmlFor="description" className="font-inter text-[13px] uppercase text-text-muted tracking-[0.5px] font-medium">
                Опис
              </label>
              <textarea
                id="description"
                name="description"
                rows="4"
                placeholder="Опишіть роботу, контекст або історію..."
                value={form.description}
                onChange={handleChange}
                className={`w-full bg-primary border ${errors.description ? 'border-status-danger' : 'border-accent-purple'} rounded-[4px] px-4 py-3 font-inter text-[15px] text-white placeholder-text-muted outline-none transition-all duration-300 focus:border-accent-pink input-glow resize-none`}
              ></textarea>
              {errors.description && <span className="text-status-danger text-xs">{errors.description}</span>}
            </div>

            {/* Photo Upload */}
            <div className="flex flex-col gap-2">
              <label className="font-inter text-[13px] uppercase text-text-muted tracking-[0.5px] font-medium">Фото</label>
              <div
                className={`w-full h-40 bg-primary border-2 border-dashed ${errors.image ? 'border-status-danger' : 'border-accent-purple'} rounded-[4px] flex flex-col items-center justify-center cursor-pointer hover:border-accent-pink hover:bg-surface/30 transition-colors group relative overflow-hidden`}
                onClick={() => fileInputRef.current?.click()}
              >
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <>
                    <i className="fa-solid fa-camera text-3xl text-text-muted mb-3 group-hover:text-accent-pink transition-colors"></i>
                    <span className="font-inter text-[15px] text-text-muted group-hover:text-white transition-colors">
                      Натисніть або перетягніть фото
                    </span>
                  </>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
              {errors.image && <span className="text-status-danger text-xs">{errors.image}</span>}
            </div>

            {/* City */}
            <div className="flex flex-col gap-2">
              <label htmlFor="city" className="font-inter text-[13px] uppercase text-text-muted tracking-[0.5px] font-medium">
                Місто / адреса
              </label>
              <div className="relative">
                <i className="fa-solid fa-location-dot absolute left-4 top-1/2 transform -translate-y-1/2 text-text-muted"></i>
                <input
                  type="text"
                  id="city"
                  name="city"
                  placeholder="напр. Київ, Подол"
                  value={form.city}
                  onChange={handleChange}
                  className={`w-full bg-primary border ${errors.city ? 'border-status-danger' : 'border-accent-purple'} rounded-[4px] pl-11 pr-4 py-3 font-inter text-[15px] text-white placeholder-text-muted outline-none transition-all duration-300 focus:border-accent-pink input-glow`}
                />
              </div>
              {errors.city && <span className="text-status-danger text-xs">{errors.city}</span>}
            </div>

            {/* Coordinates */}
            <div className="flex flex-col gap-2">
              <label className="font-inter text-[13px] uppercase text-text-muted tracking-[0.5px] font-medium">
                Координати
              </label>
              <div className="flex gap-4">
                <input
                  type="text"
                  name="lat"
                  placeholder="Широта"
                  value={form.lat}
                  onChange={handleChange}
                  className="w-1/2 bg-primary border border-accent-purple rounded-[4px] px-4 py-3 font-inter text-[15px] text-white placeholder-text-muted outline-none transition-all duration-300 focus:border-accent-pink input-glow"
                />
                <input
                  type="text"
                  name="lng"
                  placeholder="Довгота"
                  value={form.lng}
                  onChange={handleChange}
                  className="w-1/2 bg-primary border border-accent-purple rounded-[4px] px-4 py-3 font-inter text-[15px] text-white placeholder-text-muted outline-none transition-all duration-300 focus:border-accent-pink input-glow"
                />
              </div>
            </div>

            {/* Submit button */}
            <div className="mt-6 flex flex-col gap-3">
              <button
                type="submit"
                className="w-full bg-accent-pink text-white font-inter text-[15px] font-bold uppercase rounded-[4px] py-4 tracking-wider btn-shine cursor-pointer hover:brightness-110 transition-all hover:-translate-y-0.5"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Надіслати на голосування <i className="fa-solid fa-arrow-right"></i>
                </span>
              </button>
              <p className="font-inter text-[13px] text-text-muted text-center">
                <i className="fa-solid fa-circle-info mr-1 text-accent-purple"></i>
                Ваша робота зʼявиться у розділі голосування для оцінки спільнотою
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
