const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing SUPABASE_URL or SUPABASE_ANON_KEY in .env');
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

module.exports = supabase;


// const { createClient } = require('@supabase/supabase-js');

// const supabaseUrl = process.env.SUPABASE_URL;
// const supabaseKey = process.env.SUPABASE_ANON_KEY;

// const supabase = createClient(supabaseUrl, supabaseKey);

// // Upload a file to a specific bucket
// async function uploadFile(bucket, filePath, fileBuffer, contentType) {
//   const { data, error } = await supabase.storage
//     .from(bucket)
//     .upload(filePath, fileBuffer, { contentType });
//   if (error) throw error;
//   // Get public URL
//   const { data: publicUrl } = supabase.storage.from(bucket).getPublicUrl(filePath);
//   return publicUrl.publicUrl;
// }

// module.exports = { supabase, uploadFile };


// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJjbW51ZGY2cXQwMDAwajVuMWE5cnZuNDYwIiwicm9sZSI6IkFSVElTQU4iLCJpYXQiOjE3NzY0MjM4NTYsImV4cCI6MTc3NzAyODY1Nn0.IS4jkX5oGvrvZPdzxhmprWMRnff4ltjgtBiPbB3TyZc