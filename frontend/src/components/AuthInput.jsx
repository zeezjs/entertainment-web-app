function AuthInput({ label, id, type, placeholder, autoComplete}) {
    return (
        <div>
            <label className="sr-only" htmlFor={id}>
                {label}
            </label>
            <input
            id={id}
            name={id}
            type={type}
            placeholder={placeholder}
            autoComplete={autoComplete}
            required
            className="block h-[37px] w-full border-0 border-b border-solid border-greyish-blue bg-transparent px-3 pt-0 pb-4 text-[15px] font-light leading-normal text-white placeholder:text-white/50 focus:border-red focus:outline-none"
            />
       </div>  
    );

}
export default AuthInput;
//"mt-6 block h-[37px] w-full border-0 border-b border-solid border-greyish-blue bg-transparent px-3 pt-0 pb-4 text-[15px] font-light leading-normal text-white placeholder:text-white/50 focus:border-red focus:outline-none"